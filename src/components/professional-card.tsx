import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
  } from "@/components/ui/card"
  import type { Professional } from "@/lib/types"
  import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
  import { Badge } from "./ui/badge"
  import { Button } from "./ui/button"
  import { Star, Award, MessageSquareQuote } from "lucide-react"
  
  type ProfessionalCardProps = {
    professional: Professional
  }
  
  export function ProfessionalCard({ professional }: ProfessionalCardProps) {
    return (
      <Card className="flex flex-col h-full hover:border-primary transition-colors">
        <CardHeader className="flex flex-row items-start gap-4">
          <Avatar className="h-16 w-16 border">
            <AvatarImage src={professional.photoUrl} alt={professional.name} />
            <AvatarFallback>{professional.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-lg font-headline">{professional.name}</CardTitle>
            <CardDescription className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 text-accent fill-accent" />
              {professional.ratingsAvg} ({professional.ratingsCount} reviews)
            </CardDescription>
            {professional.documentStatus === 'verified' && (
                <Badge variant="outline" className="mt-1 border-green-600 text-green-600">Verified</Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4 flex-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Award className="h-4 w-4" />
            <span>{professional.yearsExperience} years of experience</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {professional.skills.slice(0, 4).map((skill, index) => (
              <Badge key={index} variant="secondary">{skill}</Badge>
            ))}
          </div>
          {professional.matchReason && (
            <div className="pt-2">
              <p className="text-sm font-semibold flex items-center gap-2 mb-1">
                <MessageSquareQuote className="h-4 w-4 text-primary" />
                Why it's a match:
              </p>
              <p className="text-sm text-muted-foreground italic border-l-2 border-primary pl-3">
                {professional.matchReason}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter>
            <Button className="w-full">Send Message</Button>
        </CardFooter>
      </Card>
    )
  }
  