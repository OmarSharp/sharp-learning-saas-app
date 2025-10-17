"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {subjects} from "@/constants";
import {Textarea} from "@/components/ui/textarea";
import {createCourse} from "@/lib/actions/course.actions";
import {redirect} from "next/navigation";

const formSchema = z.object({
    name: z.string().min(1, { message: "Course name is required"}),
    subject: z.string().min(1, { message: "Course subject is required"}),
    topic: z.string().min(1, { message: "Course topic is required"}),
    voice: z.string().min(1, { message: "Course voice is required"}),
    style: z.string().min(1, { message: "Course style is required"}),
    duration: z.coerce.number().min(1, { message: 'Duration is required.'}),
})

const AddCourseForm = () => {
    // 1. Define your form.

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            subject: '',
            topic: '',
            voice: '',
            style: '',
            duration: 15,
        },
    })


    // 2. Define a submit handler.
    const onSubmit = async (values: z.infer<typeof formSchema>)=> {
        const course = await createCourse(values);

        if (course){
            redirect(`/companins/${course.id}`)
        }else {
            console.log('Failed to create course');
            redirect('/');
        }
    }


    return (
        <div>
            Add Your Course Info
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Course Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter Course Name" className="input" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Course Subject</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange}
                                            value={field.value}
                                            defaultValue={field.value}
                                    >
                                        <SelectTrigger className="w-[280px] input capitalize">
                                            <SelectValue placeholder="Select The Subject" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {subjects.map((subject) =>(
                                                <SelectItem value={subject}
                                                key={subject}
                                                className="capitalize">{subject}</SelectItem>
                                                )
                                            )}
                                        </SelectContent>
                                    </Select>
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="topic"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Course Topic</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Enter Course Topic" className="input" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="voice"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Course Voice</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange}
                                            value={field.value}
                                            defaultValue={field.value}
                                    >
                                        <SelectTrigger className="w-[280px] input ">
                                            <SelectValue placeholder="Select The Voice" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="male">Male</SelectItem>
                                            <SelectItem value="female">Female</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="style"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Course style</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange}
                                            value={field.value}
                                            defaultValue={field.value}
                                    >
                                        <SelectTrigger className="w-[280px] input ">
                                            <SelectValue placeholder="Select The Style" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="formal">Formal</SelectItem>
                                            <SelectItem value="casual">Casual</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Course Duration</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="Enter Course Duration" className="input" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button type="submit" className="w-full cursor-pointer mt-4">Submit</Button>
                </form>
            </Form>
        </div>
    );
};

export default AddCourseForm;