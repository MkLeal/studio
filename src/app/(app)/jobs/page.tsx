import { JobCard } from "@/components/job-card";
import { jobs } from "@/lib/data";
import { FilterSidebar } from "@/components/filter-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Map } from "lucide-react";

export default function JobsPage() {
  return (
    <div className="grid md:grid-cols-[350px_1fr] gap-6 p-4 md:p-6 h-[calc(100vh-4rem)]">
      <div className="hidden md:block">
        <FilterSidebar />
      </div>
      <div className="flex flex-col gap-6 overflow-y-auto">
        <Card>
          <CardContent className="h-48 flex items-center justify-center bg-muted/50 rounded-lg">
            <div className="text-center text-muted-foreground">
              <Map className="mx-auto h-12 w-12" />
              <p className="mt-2">Map view will be available here.</p>
            </div>
          </CardContent>
        </Card>
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
           {jobs.map((job) => (
            <JobCard key={`${job.id}-2`} job={{...job, id: `${job.id}-2`}} />
          ))}
        </div>
      </div>
    </div>
  );
}
