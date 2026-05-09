"use client"

import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import {useDebounceValue } from 'usehooks-ts';
import Link from 'next/link';
import { toast } from "sonner";
import { signUpSchema } from '@/schemas/signUpSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from "zod";
import { ApiResponse } from '@/types/ApiResponse';
import axios, {AxiosError} from "axios";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';


export default function SignUpForm() {
  const [username, setUsername] = useState('');
  const [usernameMessage, setUsernameMessage] = useState('');
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [debouncedUsername] = useDebounceValue(username, 300);
  const router = useRouter();

  // Zod implementation
   const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
    },
  });

    useEffect(() => {
    const checkUsernameUnique = async () => {
      if (debouncedUsername) {
        setIsCheckingUsername(true);
        setUsernameMessage(''); // Reset message
        try {
          const response = await axios.get<ApiResponse>(
            `/api/check-username-unique?username=${debouncedUsername}`
          );
          setUsernameMessage(response.data.message);
        } catch (error) {
          const axiosError = error as AxiosError<ApiResponse>;
          setUsernameMessage(
            axiosError.response?.data.message ?? 'Error checking username'
          );
        } finally {
          setIsCheckingUsername(false);
        }
      }
    };
    checkUsernameUnique();
  }, [debouncedUsername]);

    const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
    setIsSubmitting(true);
    try {
     const response = await axios.post<ApiResponse>('/api/sign-up', data);
    toast.success("Success", {
    description: response.data.message,
    });

    router.replace(`/verify/${username}`);

      setIsSubmitting(false);
    } catch (error) {
      console.error('Error during sign-up:', error);

      const axiosError = error as AxiosError<ApiResponse>;

      // Default error message
      let errorMessage = axiosError.response?.data.message;
      ('There was a problem with your sign-up. Please try again.');

    toast.error("Sign Up Failed", {
    description: errorMessage,
    });

      setIsSubmitting(false);
    }
  };

  return (
      <div className="flex justify-center items-center min-h-screen bg-gray-800">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join Next Message
          </h1>
          <p className="mb-4">Sign up to start your anonymous adventure</p>
        </div>

        {/* Form */}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FieldGroup>

            {/* Username */}
            <Field>
              <FieldLabel>Username</FieldLabel>
              <Input
                placeholder="Username"
                {...form.register("username")}
                onChange={(e) => {
                  form.setValue("username", e.target.value)
                  setUsername(e.target.value)
                }}
              />
              {isCheckingUsername && (
                <Loader2 className="animate-spin h-4 w-4 text-muted-foreground" />
              )}
              {!isCheckingUsername && usernameMessage && (
                <p className={`text-sm ${
                  usernameMessage === 'Username is unique'
                    ? 'text-green-500'
                    : 'text-red-500'
                }`}>
                  {usernameMessage}
                </p>
              )}
              <FieldError errors={[form.formState.errors.username]} />
            </Field>

            {/* Email */}
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input
                placeholder="email@example.com"
                type="email"
                {...form.register("email")}
              />
              <p className="text-muted text-gray-400 text-sm">
                We will send you a verification code
              </p>
              <FieldError errors={[form.formState.errors.email]} />
            </Field>

            {/* Password */}
            <Field>
              <FieldLabel>Password</FieldLabel>
              <Input
                placeholder="Password"
                type="password"
                {...form.register("password")}
              />
              <FieldError errors={[form.formState.errors.password]} />
            </Field>

          </FieldGroup>

          {/* Submit Button */}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </>
            ) : (
              'Sign Up'
            )}
          </Button>
        </form>

        {/* Sign In Link */}
        <div className="text-center mt-4">
          <p>
            Already a member?{' '}
            <Link href="/sign-in" className="text-blue-600 hover:text-blue-800">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}


