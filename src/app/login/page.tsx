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

const formSchema = z.object({
  email: z.string().email({ message: "Enter a valid email." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
});

function GoogleLogo() {
  return (
    <svg viewBox="0 0 77 25" aria-hidden="true" className="h-6 w-auto">
      <g fill="none" fillRule="evenodd">
        <path
          d="M7.525 12.5c0-3.193 2.533-5.75 5.675-5.75s5.675 2.557 5.675 5.75c0 3.193-2.533 5.75-5.675 5.75S7.525 15.693 7.525 12.5zm9.05 0c0-2.48-1.938-4.438-4.375-4.438s-4.375 1.958-4.375 4.438c0 2.48 1.938 4.438 4.375 4.438s4.375-1.958 4.375-4.438z"
          fill="#ea4335"
        ></path>
        <path
          d="M21.575 12.5c0-3.193 2.533-5.75 5.675-5.75s5.675 2.557 5.675 5.75c0 3.193-2.533 5.75-5.675 5.75s-5.675-2.557-5.675-5.75zm9.05 0c0-2.48-1.938-4.438-4.375-4.438s-4.375 1.958-4.375 4.438c0 2.48 1.938 4.438 4.375 4.438s4.375-1.958 4.375-4.438z"
          fill="#fbbc05"
        ></path>
        <path
          d="M35.625 7.031c-2.925 0-4.787 1.833-5.55 3.513l8.838 3.662-.313.838c-.787 2.1-3.137 5.206-8.2 5.206-5.075 0-9.2-4.15-9.2-9.25 0-5.325 3.937-9.25 9.088-9.25 4.987 0 7.85 3.325 8.687 5.063l-1.975.837c-.663-1.463-2.313-2.613-3.625-2.613zm-5.425 7.857c1.775 0 3.313-1.125 3.825-1.788l-5.713-2.362c-1.137 2.225-.2 5.025 1.888 5.025z"
          fill="#4285f4"
          transform="translate(14)"
        ></path>
        <path
          d="M57.275 24.5c-3.15 0-5.75-2.533-5.75-5.675s2.6-5.675 5.75-5.675c2.613 0 4.35 1.625 5.075 2.825l-1.763 1.125c-.463-.825-1.525-1.637-3.312-1.637-2.125 0-3.837 1.775-3.837 3.987s1.712 3.988 3.837 3.988c2.25 0 3.25-1.35 3.475-2.025h-3.475v-2.175h5.65v9.063H57.275z"
          fill="#34a853"
          transform="translate(1)"
        ></path>
        <path
          d="M67.125 24.238V7h2.25v17.238h-2.25z"
          fill="#4285f4"
        ></path>
        <path
          d="M.7 18.238V12.9h6.125c0 3.037-2.588 5.338-6.125 5.338z"
          fill="#1a73e8"
        ></path>
      </g>
    </svg>
  );
}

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
          <div className="mx-auto my-4">
            <GoogleLogo />
          </div>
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
