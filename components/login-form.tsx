"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { authenticate } from "@/lib/actions";

import { cn } from "cn";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-2 px-4 bg-blue-600 text-white rounded disabled:opacity-50"
    >
      {pending ? "登录中..." : "登录"}
    </button>
  );
}

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [errorMessage, dispatch] = useActionState(authenticate, undefined);
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">请登录</CardTitle>
          <CardDescription>请输入账号和密码进行登录</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={dispatch}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">用户名</FieldLabel>
                <Input
                  id="username"
                  type="text"
                  name="username"
                  placeholder="请输入用户名"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">密码</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto text-sm underline-offset-4 hover:underline"
                  >
                    忘记密码?
                  </a>
                </div>
                <Input id="password" type="password" name="password" required />
              </Field>
              <Field>
                <SubmitButton />
                <FieldDescription className="text-center">
                  本平台仅供内部使用，登录账号请联系管理员获取。
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        FOOTPRINT © 2026 All Rights Reserved. <br />
      </FieldDescription>
    </div>
  );
}
