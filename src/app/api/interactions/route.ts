import { NextRequest, NextResponse } from "next/server";
import { sanitizeText, checkRateLimit } from "@/lib/sanitizer";
import {
  readInteractions,
  writeInteractions,
  leafSlots,
} from "@/lib/interactionsStorage";

export async function GET() {
  const state = readInteractions();
  // Do not leak private time capsule messages publicly; only expose counts for public view
  return NextResponse.json({
    success: true,
    bellsCount: state.bellsCount,
    poll1Counts: state.poll1Counts,
    poll2Counts: state.poll2Counts,
    cakeCounts: state.cakeCounts,
    lanterns: state.lanterns.slice(0, 12),
    treeLeaves: state.treeLeaves.slice(0, 19),
    songRequestsCount: state.songRequests.length,
    timeCapsulesCount: state.timeCapsules.length,
    signaturesCount: state.signatures.length,
  });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "anonymous-client";

  const rate = checkRateLimit(`interact-${ip}`, 30, 60 * 1000);
  if (!rate.success) {
    return NextResponse.json(
      { success: false, error: "Please wait a moment before sending another action." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const state = readInteractions();

    switch (body.action) {
      case "ring_bell": {
        state.bellsCount += 1;
        writeInteractions(state);
        return NextResponse.json({ success: true, bellsCount: state.bellsCount });
      }

      case "add_lantern": {
        const text = sanitizeText(body.text || "").slice(0, 100);
        if (text.length < 3) {
          return NextResponse.json({ success: false, error: "Please enter a brief blessing (at least 3 characters)." }, { status: 400 });
        }
        const lantern = {
          id: "l-" + Date.now(),
          text,
          x: 15 + ((state.lanterns.length * 19) % 68),
          y: 12 + ((state.lanterns.length * 17) % 45),
        };
        state.lanterns = [lantern, ...state.lanterns].slice(0, 24);
        writeInteractions(state);
        return NextResponse.json({ success: true, lanterns: state.lanterns.slice(0, 12) });
      }

      case "add_leaf": {
        const initials = sanitizeText(body.initials || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3);
        const allowedColors = ["#DCC9E8", "#E9DDF0", "#C7A77B", "#A78BAE"];
        const color = allowedColors.includes(body.color) ? body.color : "#DCC9E8";
        if (!initials) {
          return NextResponse.json({ success: false, error: "Please enter 1–3 initials." }, { status: 400 });
        }
        const slotIdx = Math.max(0, state.treeLeaves.length - 5) % leafSlots.length;
        const [x, y] = leafSlots[slotIdx];
        const leaf = { id: "t-" + Date.now(), initials, color, x, y };
        state.treeLeaves = [...state.treeLeaves, leaf].slice(0, 24);
        writeInteractions(state);
        return NextResponse.json({ success: true, treeLeaves: state.treeLeaves.slice(0, 19) });
      }

      case "vote": {
        const poll = body.poll;
        const index = Number(body.index);
        if (poll === "poll1" && (index === 0 || index === 1)) {
          state.poll1Counts[index] += 1;
        } else if (poll === "poll2" && (index === 0 || index === 1)) {
          state.poll2Counts[index] += 1;
        } else if (poll === "cake" && index >= 0 && index <= 2) {
          state.cakeCounts[index] += 1;
        } else {
          return NextResponse.json({ success: false, error: "Invalid vote." }, { status: 400 });
        }
        writeInteractions(state);
        return NextResponse.json({
          success: true,
          poll1Counts: state.poll1Counts,
          poll2Counts: state.poll2Counts,
          cakeCounts: state.cakeCounts,
        });
      }

      case "song_request": {
        const title = sanitizeText(body.title || "").slice(0, 120);
        const artist = sanitizeText(body.artist || "").slice(0, 100);
        if (title.length < 2) {
          return NextResponse.json({ success: false, error: "Please enter a song title." }, { status: 400 });
        }
        state.songRequests.unshift({
          id: "song-" + Date.now(),
          title,
          artist: artist || "Guest Selection",
          createdAt: new Date().toISOString(),
        });
        writeInteractions(state);
        return NextResponse.json({ success: true, songRequestsCount: state.songRequests.length });
      }

      case "time_capsule": {
        const name = sanitizeText(body.name || "").slice(0, 80);
        const message = sanitizeText(body.message || "").slice(0, 600);
        if (name.length < 2 || message.length < 5) {
          return NextResponse.json(
            { success: false, error: "Please enter your name and a short anniversary note." },
            { status: 400 }
          );
        }
        state.timeCapsules.unshift({
          id: "cap-" + Date.now(),
          name,
          message,
          createdAt: new Date().toISOString(),
        });
        writeInteractions(state);
        return NextResponse.json({ success: true, timeCapsulesCount: state.timeCapsules.length });
      }

      case "signature": {
        const name = sanitizeText(body.name || "").slice(0, 80) || "Esteemed Guest";
        state.signatures.unshift({
          id: "sig-" + Date.now(),
          name,
          createdAt: new Date().toISOString(),
        });
        writeInteractions(state);
        return NextResponse.json({ success: true, signaturesCount: state.signatures.length });
      }

      default:
        return NextResponse.json({ success: false, error: "Unsupported action." }, { status: 400 });
    }
  } catch (err) {
    console.error("POST /api/interactions error:", err);
    return NextResponse.json({ success: false, error: "Failed to save interaction." }, { status: 500 });
  }
}
