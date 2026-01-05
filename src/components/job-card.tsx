import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  import type { Job } from "@/lib/types"
  import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
  import { Badge } from "./ui/badge"
  import { Button } from "./ui/button"
  import { MapPin, Briefcase, Clock, DollarSign, ArrowRight } from "lucide-react"
  import Link from "next/link"
  import { formatDistanceToNow } from "date-fns"
  
  type JobCardProps = {
    job: Job
  }
  
  export function JobCard({ job }: JobCardProps) {
    return (
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-start gap-4">
          <Avatar className="h-12 w-12 border">
            <AvatarImage src={job.company.logoUrl} alt={job.company.name} />
            <AvatarFallback>{job.company.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-lg font-headline">{job.title}</CardTitle>
            <CardDescription className="text-sm">
              {job.company.name}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{job.location.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              <span>
                ${job.pay.amount} / {job.pay.type === 'hourly' ? 'hour' : 'shift'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              <span>{job.specialty[0]}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{job.schedule.join(', ')}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {job.requirements.slice(0, 3).map((req, index) => (
              <Badge key={index} variant="secondary">{req}</Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
            <p className="text-xs text-muted-foreground">
                Posted {formatDistanceToNow(job.createdAt, { addSuffix: true })}
            </p>
          <Button asChild variant="link" className="text-primary">
            <Link href={`/jobs/${job.id}`}>
              View Details <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    )
  }
  