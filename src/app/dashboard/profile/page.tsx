'use server';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { revalidatePath } from "next/cache";

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { getArtisan, updateArtisan } from "@/lib/database";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { indianStates } from "@/lib/states";

export default async function ProfilePage() {
  const user = await getArtisan('artisan-1');

  if (!user) {
    return <div>User not found.</div>
  }

  async function updateProfileAction(formData: FormData) {
    'use server';
    const updatedUser = {
      ...user!,
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      craftType: formData.get('craft-type') as string,
      phone: formData.get('phone') as string,
      location: `${formData.get('city')}, ${formData.get('state')}`,
      experience: Number(formData.get('experience')),
      bio: formData.get('bio') as string,
    }
    await updateArtisan(updatedUser);
    revalidatePath('/dashboard/profile');
  }

  const [city, state] = user.location.split(', ');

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
          <form className="grid gap-6" action={updateProfileAction}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid gap-3">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" type="text" defaultValue={user.name} />
                </div>
                <div className="grid gap-3">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" defaultValue={user.email} />
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="craft-type">Craft Type</Label>
                    <Input id="craft-type" name="craft-type" type="text" defaultValue={user.craftType} />
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" type="tel" defaultValue={user.phone} />
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" name="city" type="text" defaultValue={city} />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="state">State</Label>
                  <Select name="state" defaultValue={state}>
                    <SelectTrigger id="state">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {indianStates.map((stateName) => (
                        <SelectItem key={stateName} value={stateName}>
                          {stateName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input id="experience" name="experience" type="number" defaultValue={user.experience} />
                </div>
            </div>
             <div className="grid gap-3">
                <Label htmlFor="bio">Artisan Bio</Label>
                <Textarea id="bio" name="bio" defaultValue={user.bio} className="min-h-32" />
            </div>
            <div className="flex justify-end gap-2">
                 <Button variant="outline" type="reset">Cancel</Button>
                <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
