"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { studentScheduleContent } from "@/config/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar as CalendarIcon, Clock, Video, VideoOff } from "lucide-react";
import { cn } from "@/lib/utils";

const scheduleData = [
  {
    day: "Today",
    date: "Jan 12",
    events: [
      {
        id: 1,
        title: "Mentorship Session: Project Review",
        time: "10:00 AM - 11:00 AM",
        type: "mentorship",
        mentor: "Dr. Sarah Chen",
        status: "upcoming",
        link: "#"
      },
      {
        id: 2,
        title: "Live Class: Neural Networks Deep Dive",
        time: "02:00 PM - 04:00 PM",
        type: "class",
        mentor: "Prof. Rao",
        status: "upcoming",
        link: "#"
      }
    ]
  },
  {
    day: "Tomorrow",
    date: "Jan 13",
    events: [
      {
        id: 3,
        title: "Peer Programming: Group A",
        time: "05:00 PM - 06:00 PM",
        type: "peer",
        mentor: "Group Session",
        status: "upcoming",
        link: "#"
      }
    ]
  },
  {
    day: "Wednesday",
    date: "Jan 14",
    events: []
  }
];

export default function SchedulePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{studentScheduleContent.heading}</h1>
        <p className="text-muted-foreground">Keep track of your live classes and mentorship sessions.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_300px]">
        {/* Main Timeline */}
        <div className="space-y-8">
          {scheduleData.map((dayGroup, i) => (
            <div key={i} className="relative pl-6 border-l border-white/10 space-y-6">
              <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
              <div>
                <h3 className="text-lg font-semibold">{dayGroup.day} <span className="text-muted-foreground font-normal ml-2">{dayGroup.date}</span></h3>
              </div>

              {dayGroup.events.length > 0 ? (
                <div className="grid gap-4">
                  {dayGroup.events.map((event) => (
                    <Card key={event.id} className="glass-card border-0 hover:bg-white/5 transition-colors">
                      <CardContent className="p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                        <div className="flex-shrink-0 p-3 rounded-lg bg-white/5 border border-white/10 text-center min-w-[100px]">
                          <div className="text-sm font-medium">{event.time.split('-')[0]}</div>
                          <div className="text-xs text-muted-foreground mt-1">Duration: {event.type === 'class' ? '2h' : '1h'}</div>
                        </div>

                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            {event.type === 'mentorship' && <Badge variant="secondary" className="bg-purple-900/30 text-purple-400 hover:bg-purple-900/40">1:1 Mentorship</Badge>}
                            {event.type === 'class' && <Badge variant="secondary" className="bg-blue-900/30 text-blue-400 hover:bg-blue-900/40">Live Class</Badge>}
                            {event.type === 'peer' && <Badge variant="secondary" className="bg-orange-900/30 text-orange-400 hover:bg-orange-900/40">Peer Session</Badge>}
                          </div>
                          <h4 className="font-semibold text-base">{event.title}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Avatar className="h-5 w-5">
                              <AvatarFallback className="text-[10px]">SC</AvatarFallback>
                            </Avatar>
                            {event.mentor}
                          </div>
                        </div>

                        <Button size="sm" className={cn(
                          "w-full sm:w-auto",
                          event.status === 'upcoming' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        )}>
                          {event.status === 'upcoming' ? (
                            <><Video className="mr-2 h-4 w-4" /> Join Now</>
                          ) : (
                            <><VideoOff className="mr-2 h-4 w-4" /> Ended</>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="p-8 rounded-lg border border-dashed border-white/10 text-center text-muted-foreground">
                  No events scheduled for this day. Enjoy your study time!
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Sidebar Calendar Widget */}
        <div className="space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-primary" /> Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center p-8 bg-white/5 rounded-lg border border-white/5">
                [Calendar Component Placeholder]
              </div>
              <Button variant="outline" className="w-full mt-4 border-white/10">Sync with Google Calendar</Button>
            </CardContent>
          </Card>
          <Card className="glass-card border-0 bg-gradient-to-b from-blue-900/20 to-transparent">
            <CardHeader>
              <CardTitle className="text-base">Office Hours</CardTitle>
              <CardDescription>Drop in for quick questions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span>Mon - Fri</span>
                <span className="font-mono text-muted-foreground">10AM - 6PM EST</span>
              </div>
              <Button size="sm" variant="secondary" className="w-full">Book a Slot</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
