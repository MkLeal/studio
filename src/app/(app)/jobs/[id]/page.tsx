import { jobs, professionals } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { MapPin, Briefcase, Clock, DollarSign, CheckCircle, Award, Star } from 'lucide-react';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const jobId = params.id.replace('-2', '');
  const job = jobs.find(j => j.id === jobId);

  if (!job) {
    notFound();
  }
  
  const heroImage = PlaceHolderImages.find(img => img.id === 'job-detail-hero');
  const currentUser = professionals[0];

  return (
    <div className="container mx-auto py-8">
      <div className="relative h-64 w-full rounded-lg overflow-hidden mb-8 shadow-lg">
        {heroImage && 
            <Image 
                src={heroImage.imageUrl} 
                alt="Caregiving" 
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint={heroImage.imageHint} 
                priority
            />
        }
        <div className="absolute inset-0 bg-black/50 flex items-end p-8">
            <h1 className="text-4xl font-headline font-bold text-white">{job.title}</h1>
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Job Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{job.description}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {job.requirements.map((req, index) => (
                <Badge key={index}>{req}</Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-muted-foreground">
                <div className="flex items-start gap-3"><MapPin className="h-5 w-5 text-primary mt-1" /> <div><strong>Location:</strong><br />{job.location.address}</div></div>
                <div className="flex items-start gap-3"><DollarSign className="h-5 w-5 text-primary mt-1" /><div><strong>Payment:</strong><br />${job.pay.amount} per {job.pay.type}</div></div>
                <div className="flex items-start gap-3"><Clock className="h-5 w-5 text-primary mt-1" /><div><strong>Schedule:</strong><br />{job.schedule.join(', ')}</div></div>
                <div className="flex items-start gap-3"><Briefcase className="h-5 w-5 text-primary mt-1" /><div><strong>Specialties:</strong><br />{job.specialty.join(', ')}</div></div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="text-center">
            <CardContent className="p-6">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button size="lg" className="w-full font-bold text-lg">Apply Now</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Submit Proposal for {job.title}</DialogTitle>
                        </DialogHeader>
                        <form className="space-y-4">
                            <div>
                                <Label htmlFor="message">Message</Label>
                                <Textarea id="message" placeholder="Write a short introduction and explain why you're a good fit."/>
                            </div>
                            <div>
                                <Label htmlFor="rate">Your Rate (${job.pay.type === 'hourly' ? '/hr' : '/shift'})</Label>
                                <Input id="rate" type="number" defaultValue={job.pay.amount}/>
                            </div>
                            <Button type="submit" className="w-full">Send Proposal</Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar className="h-16 w-16 border">
                <AvatarImage src={job.company.logoUrl} alt={job.company.name} />
                <AvatarFallback>{job.company.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>{job.company.name}</CardTitle>
                {job.company.verified && <CardDescription className="flex items-center gap-1 text-green-600"><CheckCircle className="h-4 w-4"/> Verified Company</CardDescription>}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Leading provider of in-home care services, committed to quality and compassion.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>This is how the company sees you.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={currentUser.photoUrl} alt={currentUser.name} />
                        <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-semibold">{currentUser.name}</h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Star className="h-4 w-4 text-accent fill-accent"/> {currentUser.ratingsAvg} ({currentUser.ratingsCount} reviews)
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <Award className="h-4 w-4 text-primary" /> {currentUser.yearsExperience} years of experience
                </div>
                 <div className="flex flex-wrap gap-2">
                    {currentUser.skills.slice(0, 4).map((skill, index) => (
                        <Badge key={index} variant="secondary">{skill}</Badge>
                    ))}
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
