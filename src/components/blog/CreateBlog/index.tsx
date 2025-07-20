/* eslint-disable @next/next/no-img-element */
"use client"

import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { toast } from "sonner"
import { useSelector } from "react-redux"
import { themeStatetype } from "@/state/Global"
import { useCreateBlogMutation } from "@/state/Api/blog"
import { AnimatePresence } from "framer-motion"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"
// Set backend URL from environment variable
const Backend_url = process.env.NEXT_PUBLIC_BACKEND_URL;

export const CreateBlogDialog = () => {

    // create blog function
    const [createBlog] = useCreateBlogMutation()
    const userData = useSelector((state: { global: themeStatetype }) => state.global.user)

    const [open, setOpen] = useState(false)
    const [formData, setFormData] = useState({
        heading: "",
        tags: "",
        content: "",
    })

    const [links, setLinks] = useState([{ link: "", linkTitle: "" }])
    const [coverImageFile, setCoverImageFile] = useState<File | null>(null)
    const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null)
    const [uploadStatus, setUploadStatus] = useState<string>("Upload")

    // function to validate Urls 
    const isValidUrl = (url: string) => {
        try {
            new URL(url)
            return true
        } catch (err) {
            console.log(err)
            return false
        }
    }

    // function to Validate form
    const validateForm = () => {
        if (!formData.heading || !formData.tags || !formData.content || !coverImageFile) {
            toast.error("Please fill all required fields.")
            return false
        }

        for (let i = 0; i < links.length; i++) {
            const { link } = links[i]
            if (link.trim() !== "" && !isValidUrl(link.trim())) {
                toast.error(`Invalid link at position ${i + 1}`)
                return false
            }
        }

        return true
    }
    

    // Update Form Data
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    // update Image 
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setCoverImageFile(file)
            setCoverImagePreview(URL.createObjectURL(file))
        }
    }

    // update links 
    const handleLinkChange = (index: number, field: "link" | "linkTitle", value: string) => {
        const updated = [...links]
        updated[index][field] = value
        setLinks(updated)
    }

    // function to add link field
    const addLinkField = () => setLinks(prev => [...prev, { link: "", linkTitle: "" }])

    // function to remove link Field
    const removeLinkField = (index: number) => setLinks(prev => prev.filter((_, i) => i !== index))

    // uploading cover image to backend
    const uploadCoverImage = async (): Promise<string | null> => {
        if (!coverImageFile) return null

        setUploadStatus("UpLoading Image")
        const tagsArray = formData.tags.split(",").map(tag => tag.trim())
        const formdata = new FormData();
        formdata.append("files", coverImageFile);
        formdata.append("userId", userData.id);
        formdata.append("tags", JSON.stringify(tagsArray));

        try {
            const res = await fetch(`${Backend_url}/upload`, {
                method: "POST",
                body: formdata,
                headers: { Accept: "application/json" },
            });
            const data = await res.json();

            if (!res.ok || !data.attachmentsArray?.[0]) {
                throw new Error("Upload failed");
            }

            return data.attachmentsArray[0];
        } catch (err) {
            console.log(err)
            setUploadStatus("Upload")
            toast.error("Image upload failed")
            return null
        }
    }

    // uploading blog 
    const handleSubmit = async () => {
        if (!validateForm()) return;

        try {
            // Upload cover image to backend
            const coverImageId = await uploadCoverImage();

            // checking if image is uploaded sucessfully
            if (coverImageFile) {
                setUploadStatus("Uploading Blog")
            }
            else {
                return
            }

            // Prepare blog payload
            const tagsArray = formData.tags.split(",").map(tag => tag.trim());
            const cleanedLinks = links
                .filter(link => link.link.trim() !== "")
                .map(link => ({
                    link: link.link.trim(),
                    linkTitle: link.linkTitle.trim() || null,
                }));

            const blogPayload = {
                creator: userData.id,
                heading: formData.heading,
                tags: tagsArray,
                content: formData.content,
                coverImage: coverImageId,
                externalLinks: cleanedLinks
            };

            // Call GraphQL mutation using RTK
            await createBlog(blogPayload)
                .unwrap()
                .then((data) => {
                    console.log(data)
                    toast.success("Blog created successfully!");
                    setOpen(false);
                    setFormData({ heading: "", tags: "", content: "" });
                    setCoverImageFile(null);
                    setCoverImagePreview(null);
                    setLinks([{ link: "", linkTitle: "" }]);
                })
                .catch(console.log);


        } catch (err) {
            console.error("Create Blog Error:", err);
            toast.error("Error creating blog");
        } finally {
            setUploadStatus("Upload")
        }
    };


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>Create Blog</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create New Blog</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    {coverImagePreview && (
                        <img
                            src={coverImagePreview}
                            alt="Cover Preview"
                            className="w-full rounded-xl object-cover max-h-60 border"
                        />
                    )}
                    <div className="space-y-1">
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            required
                        />
                        <p className="text-xs text-muted-foreground px-2">
                            Use a <span className="text-red-500 font-medium">portrait image</span> for a better experience.
                        </p>
                    </div>
                    <Input
                        name="heading"
                        placeholder="Blog heading *"
                        value={formData.heading}
                        onChange={handleChange}
                        required
                    />
                    <Input
                        name="tags"
                        placeholder="Tags (comma separated) *"
                        value={formData.tags}
                        onChange={handleChange}
                        required
                    />
                    <div>
                        <Textarea
                            name="content"
                            placeholder="Write your content here .... *"
                            value={formData.content}
                            onChange={handleChange}
                            required
                        />
                        <p className="text-xs text-muted-foreground p-2">
                            Supports <span className="font-medium text-red-400">Markdown</span> formatting (headings, bold, links, lists, etc.)
                        </p>
                    </div>
                    {/* External Links Section */}
                    <div className="space-y-2">
                        <label className="font-semibold">External Links (Optional)</label>
                        {links.map((link, index) => (
                            <div key={index} className="flex gap-2 items-center">
                                <Input
                                    placeholder="Link title"
                                    value={link.linkTitle}
                                    onChange={(e) => handleLinkChange(index, "linkTitle", e.target.value)}
                                />
                                <Input
                                    placeholder="https://example.com"
                                    value={link.link}
                                    onChange={(e) => handleLinkChange(index, "link", e.target.value)}
                                />
                                {links.length > 1 && (
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => removeLinkField(index)}
                                    >
                                        ✕
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button variant="ghost" onClick={addLinkField}>+ Add another link</Button>
                    </div>
                </div>

                <DialogFooter>
                    <Button onClick={handleSubmit} disabled={uploadStatus != "Upload"}>
                        <AnimatePresence>
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="flex gap-1 items-center "
                            >
                                {
                                  uploadStatus != "Upload" && <Loader2 className="animate-spin"/>  
                                }
                                {uploadStatus}
                            </motion.span>
                        </AnimatePresence>
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}




