"use client";

import { DotOutlineIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

import EventStatus from "@/components/EventStatus";
import { getEventStatus } from "@/utils/date";

export function useCurrentTime() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
export function isRecent(date: string | null, now: number | null) {
  if (!date || now === null) return false;
  const day = new Date(now).toLocaleDateString("en-CA", {
    timeZone: "Asia/Seoul",
  });
  const diff = Date.parse(day) - Date.parse(date.slice(0, 10));
  return diff >= 0 && diff <= 10 * 86_400_000;
}
export function NewNoticeDot({
  date,
  className = "absolute -right-[20px] -top-[12px] text-red-600",
}: {
  date: string;
  className?: string;
}) {
  const now = useCurrentTime();
  return isRecent(date, now) ? (
    <span className={className}>
      <DotOutlineIcon size={28} weight="fill" />
    </span>
  ) : null;
}
export function LiveEventStatus({
  start,
  end,
}: {
  start: Date | string;
  end: Date | string;
}) {
  const now = useCurrentTime();
  return now === null ? null : (
    <EventStatus status={getEventStatus(start, end)} />
  );
}
