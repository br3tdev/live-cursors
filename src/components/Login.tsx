import { LogIn } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardFooter, CardHeader } from "./ui/card";
import { Input } from "./ui/input";

interface LoginProps {
  onSubmit: (username: string) => void;
}

export function Login({ onSubmit }: LoginProps) {
  const [username, setUsername] = useState("");

  return (
    <>
      <Card className="max-w-sm">
        <CardHeader className="flex flex-row items-center">
          <div className="w-full flex justify-between">
            <div className="flex flex-col items-start">
              <p className="text-lg font-medium leading-none">Welcome</p>
              <p className="text-sm text-muted-foreground">
                What should people call you?
              </p>
            </div>
          </div>
        </CardHeader>
        <CardFooter>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit(username);
            }}
            className="relative flex w-full items-center space-x-2"
          >
            <Input
              type="text"
              value={username}
              placeholder="username"
              className="flex-1 h-12"
              onChange={(e) => setUsername(e.target.value)}
            />
            <Button
              className="absolute right-4 rounded-full p-0"
              type="submit"
              size="icon"
              variant={"ghost"}
              disabled={username.length === 0}
            >
              <LogIn />
              <span className="sr-only">Log in</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </>
  );
}
