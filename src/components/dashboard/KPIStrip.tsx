import KPICard from "./KPICard";
import { useState, useEffect } from "react";

const KPIStrip = () => {
  const [loading, setLoading] = useState({
    courses: true,
    messages: true,
    events: true,
    goals: true,
  });

  useEffect(() => {
    // Simulate independent loading for each card
    const timers = [
      setTimeout(() => setLoading(prev => ({ ...prev, courses: false })), 600),
      setTimeout(() => setLoading(prev => ({ ...prev, messages: false })), 900),
      setTimeout(() => setLoading(prev => ({ ...prev, events: false })), 1200),
      setTimeout(() => setLoading(prev => ({ ...prev, goals: false })), 1500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="w-full pb-2">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-2">
        <KPICard
          value={3}
          label="Active Courses"
          loading={loading.courses}
          onClick={() => console.log("Deep link to My Courses")}
        />
        <KPICard
          value={12}
          label="Unread Messages"
          loading={loading.messages}
          hasBadge={true}
          onClick={() => console.log("Deep link to Chat list")}
        />
        <KPICard
          value={2}
          label="Upcoming Events"
          loading={loading.events}
          onClick={() => console.log("Deep link to Calendar")}
        />
        <KPICard
          value="65%"
          label="Goals Progress"
          loading={loading.goals}
          progress={65}
          onClick={() => console.log("Deep link to Wellness Tracker")}
        />
      </div>
    </section>
  );
};

export default KPIStrip;
