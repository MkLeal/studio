'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { allAvailability, allSkills } from "@/lib/data";
import { Filter, X } from "lucide-react";
import { useState } from "react";

export function FilterSidebar() {
  const [radius, setRadius] = useState(15);

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between border-b px-6 py-4">
        <CardTitle className="text-lg font-headline flex items-center gap-2">
            <Filter className="h-5 w-5"/>
            Filters
        </CardTitle>
        <Button variant="ghost" size="icon" className="h-6 w-6">
            <X className="h-4 w-4"/>
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="p-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="keywords">Keywords</Label>
              <Input id="keywords" placeholder="e.g., Alzheimer, Sondas" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="e.g., São Paulo, SP" />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between">
                <Label>Service Radius</Label>
                <span className="text-sm text-muted-foreground">{radius} km</span>
              </div>
              <Slider
                defaultValue={[15]}
                max={100}
                step={1}
                onValueChange={(value) => setRadius(value[0])}
              />
            </div>
            <div className="space-y-2">
                <Label>Specialty / Skills</Label>
                <ScrollArea className="h-40 rounded-md border p-2">
                    <div className="space-y-2">
                    {allSkills.map(skill => (
                        <div key={skill} className="flex items-center gap-2">
                            <Checkbox id={`skill-${skill}`} />
                            <Label htmlFor={`skill-${skill}`} className="font-normal">{skill}</Label>
                        </div>
                    ))}
                    </div>
                </ScrollArea>
            </div>
             <div className="space-y-2">
                <Label>Availability</Label>
                <div className="space-y-2">
                    {allAvailability.map(avail => (
                        <div key={avail} className="flex items-center gap-2">
                            <Checkbox id={`avail-${avail}`} />
                            <Label htmlFor={`avail-${avail}`} className="font-normal">{avail}</Label>
                        </div>
                    ))}
                </div>
            </div>
            <div className="space-y-2">
              <Label>Contract Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="shift">Per Shift</SelectItem>
                  <SelectItem value="full-time">Full-time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="min-pay">Minimum Pay</Label>
              <Input id="min-pay" type="number" placeholder="e.g., 50" />
            </div>
            <div className="flex gap-2">
                <Button className="w-full" variant="outline">Clear</Button>
                <Button className="w-full">Apply</Button>
            </div>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
