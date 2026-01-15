import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, isSameDay, parseISO } from "date-fns";
import { ja } from "date-fns/locale";

interface TimeSlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  reason?: string;
}

interface AvailabilityCalendarProps {
  spaceId: number;
  spaceName: string;
  onDateSelect?: (date: Date) => void;
  bookedDates?: string[]; // Array of ISO date strings
  blockedDates?: Array<{
    date: string;
    reason?: string;
  }>;
}

export function AvailabilityCalendar({
  spaceId,
  spaceName,
  onDateSelect,
  bookedDates = [],
  blockedDates = [],
}: AvailabilityCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date && onDateSelect) {
      onDateSelect(date);
    }
  };

  const isDateBooked = (date: Date) => {
    return bookedDates.some((bookedDate) => {
      try {
        return isSameDay(parseISO(bookedDate), date);
      } catch {
        return false;
      }
    });
  };

  const isDateBlocked = (date: Date) => {
    return blockedDates.some((blocked) => {
      try {
        return isSameDay(parseISO(blocked.date), date);
      } catch {
        return false;
      }
    });
  };

  const getDateStatus = (date: Date) => {
    if (isDateBlocked(date)) return "blocked";
    if (isDateBooked(date)) return "booked";
    return "available";
  };

  const modifiers = {
    booked: (date: Date) => isDateBooked(date),
    blocked: (date: Date) => isDateBlocked(date),
  };

  const modifiersStyles = {
    booked: {
      backgroundColor: "var(--muted)",
      color: "var(--muted-foreground)",
      textDecoration: "line-through",
    },
    blocked: {
      backgroundColor: "var(--destructive)",
      color: "var(--destructive-foreground)",
      opacity: 0.5,
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{spaceName} 予約カレンダー</CardTitle>
        <CardDescription>
          予約可能な日付を選択してください
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleDateSelect}
          locale={ja}
          modifiers={modifiers}
          modifiersStyles={modifiersStyles}
          disabled={(date) => {
            // Disable past dates
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return date < today || isDateBlocked(date);
          }}
          className="rounded-md border"
        />

        <div className="space-y-2">
          <div className="text-sm font-medium">凡例</div>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-primary"></div>
              <span>選択中</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-muted"></div>
              <span>予約済み</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-destructive opacity-50"></div>
              <span>利用不可</span>
            </div>
          </div>
        </div>

        {selectedDate && (
          <div className="rounded-lg border p-4">
            <div className="text-sm font-medium mb-2">
              {format(selectedDate, "yyyy年M月d日（E）", { locale: ja })}
            </div>
            <div className="text-sm text-muted-foreground">
              {getDateStatus(selectedDate) === "available" && (
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  予約可能
                </Badge>
              )}
              {getDateStatus(selectedDate) === "booked" && (
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                  一部予約済み
                </Badge>
              )}
              {getDateStatus(selectedDate) === "blocked" && (
                <Badge variant="destructive">
                  利用不可
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
