"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "admin@family.com", password: "password123" },
  });

  const onSubmit = async (values: FormValues) => {
    const result = await login(values);
    setAuth(result.user);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-sky-50 to-white px-4 dark:from-slate-900 dark:to-slate-950">
      <Card className="w-full max-w-md shadow-soft">
        <CardHeader>
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>Login to access your family tree workspace</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-1">
              <Label>Email</Label>
              <Input {...form.register("email")} />
            </div>
            <div className="space-y-1">
              <Label>Password</Label>
              <Input type="password" {...form.register("password")} />
            </div>
            <div className="flex items-center justify-between">
              <Button type="submit">Login</Button>
              <Button type="button" variant="ghost">
                Forgot Password
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
