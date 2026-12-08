import { NextResponse } from "next/server";
import { dbConnect } from "../../../lib/db";
import { Visit } from "../../../models/Visit";
import { Post } from "../../../models/Post";

export const GET = async () => {
  try {
    await dbConnect();
    const days = [...Array(30)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      return d.toISOString().slice(0, 10);
    });

    const daily = await Visit.aggregate([
      { $match: { day: { $gte: days[0] } } },
      { $group: { _id: "$day", views: { $sum: "$views" } } },
    ]);
    const byDay = Object.fromEntries(daily.map((d) => [d._id, d.views]));
    const series = days.map((day) => ({ day, views: byDay[day] || 0 }));

    const topPages = await Visit.aggregate([
      { $group: { _id: "$path", views: { $sum: "$views" } } },
      { $sort: { views: -1 } },
      { $limit: 10 },
    ]);

    const topPosts = await Post.find({})
      .select("slug title views -_id")
      .sort({ views: -1 })
      .limit(10)
      .lean();

    const total = series.reduce((a, b) => a + b.views, 0);

    return NextResponse.json({ total, series, topPages, topPosts });
  } catch {
    return NextResponse.json(
      { total: 0, series: [], topPages: [], topPosts: [] },
      { status: 200 }
    );
  }
};


