"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { tutorCalendarContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock, Video, Plus, Users } from "lucide-react";

export default function CalendarPage() {
  const events = [
    {
      id: 1,
      title: "Advanced Copilot Patterns - Live Session",
      time: "10:00 AM - 11:30 AM",
      date: "Today, Jan 12",
      type: "class",
      attendees: 45,
      status: "upcoming"
    },
    {
      id: 2,
      title: "1:1 Mentorship with Rahul V.",
      time: "02:00 PM - 02:30 PM",
      date: "Today, Jan 12",
      type: "mentorship",
      videoLink: "#",
      status: "upcoming"
    },
    {
      id: 3,
      title: "GenAI Ethics Discussion",
      time: "04:00 PM - 05:00 PM",
      date: "Tomorrow, Jan 13",
      type: "class",
      attendees: 120,
      status: "upcoming"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{tutorCalendarContent.heading}</h1>
          <p className="text-muted-foreground">Manage your live sessions and availability.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-white/10">Sync Calendar</Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Session
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          {events.map((event) => (
            <Card key={event.id} className="glass-card border-0 hover:bg-white/5 transition-colors">
              <CardContent className="p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="flex-shrink-0 p-3 rounded-lg bg-white/5 border border-white/10 text-center min-w-[120px]">
                  <div className="text-sm font-bold text-primary">{event.date}</div>
                  <div className="text-xs text-muted-foreground mt-1">{event.time.split('-')[0]}</div>
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    {event.type === 'class' ?
                      <Badge variant="secondary" className="bg-purple-500/10 text-purple-400 border-purple-500/20">Live Class</Badge> :
                      <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">Mentorship</Badge>
                    }
                  </div>
                  <h4 className="font-semibold text-lg">{event.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center"><Clock className="mr-1 h-3 w-3" /> {event.time}</span>
                    {event.attendees && <span className="flex items-center"><Users className="mr-1 h-3 w-3" /> {event.attendees} Registered</span>}
                  </div>
                </div>

                <Button size="sm" className="bg-primary text-primary-foreground min-w-[100px]">
                  <Video className="mr-2 h-4 w-4" /> Start
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-base">Quick Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-white/5 rounded-lg text-center text-sm text-muted-foreground border border-white/5 border-dashed">
                Calendar Widget Placeholder
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
