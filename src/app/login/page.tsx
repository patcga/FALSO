"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { transformString } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GoogleLogo } from "@/components/google-logo";

const formSchema = z.object({
  email: z.string().email({ message: "Enter a valid email." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
});

export default function LoginPage() {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const transformedEmail = transformString(values.email);
    const transformedPassword = transformString(values.password);

    localStorage.setItem("transformedEmail", transformedEmail);
    localStorage.setItem("transformedPassword", transformedPassword);
    
    router.push("/share");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-muted p-4">
      <Card className="w-full max-w-sm bg-white dark:bg-card">
        <CardHeader className="text-center">
          <GoogleLogo className="mx-auto my-4 h-8" />
          <CardTitle className="text-2xl text-zinc-900 dark:text-foreground">Sign in</CardTitle>
          <CardDescription className="text-zinc-600 dark:text-muted-foreground">
            Use your Google Account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Input
                          placeholder=" "
                          {...field}
                          className="peer block w-full rounded-md border border-gray-300 bg-transparent px-3 py-4 text-zinc-900 dark:text-foreground dark:border-input focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                        <FormLabel className="pointer-events-none absolute left-3 top-4 z-10 origin-[0] -translate-y-7 scale-75 transform text-gray-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-7 peer-focus:scale-75 peer-focus:text-blue-600 dark:text-muted-foreground dark:peer-focus:text-blue-500">
                          Email or phone
                        </FormLabel>
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-600 dark:text-destructive"/>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                     <div className="relative">
                        <Input
                          type="password"
                          placeholder=" "
                          {...field}
                          className="peer block w-full rounded-md border border-gray-300 bg-transparent px-3 py-4 text-zinc-900 dark:text-foreground dark:border-input focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                        <FormLabel className="pointer-events-none absolute left-3 top-4 z-10 origin-[0] -translate-y-7 scale-75 transform text-gray-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-7 peer-focus:scale-75 peer-focus:text-blue-600 dark:text-muted-foreground dark:peer-focus:text-blue-500">
                          Password
                        </FormLabel>
                      </div>
                    </FormControl>
                     <FormMessage className="text-red-600 dark:text-destructive"/>
                  </FormItem>
                )}
              />
              <div className="flex items-center justify-between pt-4">
                 <Button type="button" variant="link" className="p-0 text-blue-600 dark:text-blue-500">
                    Create account
                  </Button>
                <Button type="submit" className="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
                  Log in
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </main>
  );
}
