import Link from "next/link"
import {
  CircleUser,
  Menu,
  Package2,
  Search,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { user } from "@/lib/placeholder-data"

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Artisan Profile</CardTitle>
          <CardDescription>
            Update your personal and workshop information here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid gap-3">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" type="text" defaultValue={user.name} />
                </div>
                <div className="grid gap-3">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue={user.email} />
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="craft-type">Craft Type</Label>
                    <Input id="craft-type" type="text" defaultValue={user.craftType} />
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" defaultValue={user.phone} />
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="location">Location (City, State)</Label>
                    <Input id="location" type="text" defaultValue={user.location} />
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input id="experience" type="number" defaultValue={user.experience} />
                </div>
            </div>
             <div className="grid gap-3">
                <Label htmlFor="bio">Artisan Bio</Label>
                <Textarea id="bio" defaultValue={user.bio} className="min-h-32" />
            </div>
            <div className="flex justify-end gap-2">
                 <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
