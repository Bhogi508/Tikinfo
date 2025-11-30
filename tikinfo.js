addEventListener("fetch", e => e.respondWith(handle(e.request)));

async function handle(req) {
  const u = new URL(req.url);
  const name = u.searchParams.get("username");
  if (!name) return j({ error: "missing_username" }, 400);

  try {
    const r = await fetch(
      `https://www.tiktok.com/@${name}?__a=1&__d=1`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
        }
      }
    );

    const d = await r.json();
    const user = d?.userInfo?.user;

    if (!user) return j({ error: "not_found" });

    return j({
      id: user.id,
      username: user.uniqueId,
      name: user.nickname,
      avatar: user.avatarLarger,
      followers: d.userInfo.stats.followerCount,
      following: d.userInfo.stats.followingCount,
      likes: d.userInfo.stats.heartCount,
      videos: d.userInfo.stats.videoCount
    });

  } catch (e) {
    return j({ error: e.message }, 500);
  }
}

function j(o, s=200) {
  return new Response(JSON.stringify(o,null,2), {
    status:s,
    headers:{"Content-Type":"application/json"}
  });
}