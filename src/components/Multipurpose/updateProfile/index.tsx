'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { setUser, themeStatetype } from '@/state/Global';
import { Loader, Pencil } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useUpdateUserMutation } from '@/state/Api/user/api';

const schema = z.object({
  username: z.string().min(2).max(20),
  description: z.string().max(200),
});

const Backend_url = process.env.NEXT_PUBLIC_BACKEND_URL;

type FormData = z.infer<typeof schema>;

export function UpdateProfileDialog() {
  const dispatch = useDispatch();
  const user = useSelector((state: { global: themeStatetype }) => state.global.user);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: user.username,
      description: user.description,
    },
  });

  const [imagePreview, setImagePreview] = useState<string>(user.profileImageUrl || '');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [updating, setUpdating] = useState(false);
  const [updateUser] = useUpdateUserMutation();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: FormData) => {
    if (!data.description && !data.username && !imageFile) {
      toast.info('All the fields are empty');
      return;
    }
    setUpdating(true);
    const formdata = new FormData();
    let AttachmentUrl = { attachmentsArray: [] };

    if (imageFile) {
      formdata.append('files', imageFile);
      formdata.append('userId', user.id);

      const response = await fetch(`${Backend_url}/upload`, {
        method: 'POST',
        body: formdata,
        headers: {
          Accept: 'application/json',
        },
      });

      AttachmentUrl = await response.json();
    }

    updateUser({
      username: data.username,
      description: data.description,
      AttchmentUrl: AttachmentUrl.attachmentsArray[0],
      userId: user.id,
    })
      .unwrap()
      .then((res) => {
        if (res.data) {
          const updated = res.data.UpdateProfile;
          console.log({
              id: updated.id,
              email: user.email,
              username: updated.username,
              profileImageUrl: updated.profileImageUrl,
              description: updated.description,
            })
          dispatch(
            setUser({
              id: updated.id,
              email: user.email,
              username: updated.username,
              profileImageUrl: updated.profileImageUrl,
              description: updated.description,
            })
          );
          setImagePreview(updated.profileImageUrl);
          setImageFile(null);
          toast.success('Profile updated successfully');
        } else {
          console.log(res.errors)
          toast.error(res?.errors?.[0]?.message || 'Failed to update profile');
        }
      });
    setUpdating(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Pencil className="w-4 h-4" />
          Edit Profile
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Update Your Profile</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-4">
          {/* Profile Image Upload */}
          <div className="space-y-2">
            <Label>Profile Image</Label>
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-24 h-24 object-cover rounded-full border border-gray-300 shadow-sm"
              />
            )}
            <Input type="file" accept="image/*" onChange={handleImageChange} />
          </div>

          {/* Username */}
          <div>
            <Label>Username</Label>
            <Input
              {...register('username')}
              placeholder="Enter username"
              className="w-full sm:w-full"
            />
            {errors.username && (
              <p className="text-red-500 text-sm">{errors.username.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <Label>About You</Label>
            <Input {...register('description')} placeholder="Short bio..." />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="submit" disabled={updating} className="w-full mt-2">
              <Loader size={20} className={`${updating ? "animate-spin":"hidden"}`} />
              <span className='text-sm '>
                {
                  updating ? 'Updating...' : 'Save Changes'
                }
              </span>

            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
