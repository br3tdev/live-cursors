import throttle from "lodash.throttle";
import { RotateCcw } from "lucide-react";
import * as React from "react";
import useWebSocket from "react-use-websocket";
import { Cursor } from "./components/Cursor";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";
import { Button } from "./components/ui/button";
import {
  AvatarGroup,
  AvatarGroupTooltip,
} from "./components/ui/shadcn-io/avatar-group";

const AVATARS = [
  {
    src: "https://pbs.twimg.com/profile_images/1909615404789506048/MTqvRsjo_400x400.jpg",
    fallback: "SK",
    tooltip: "Skyleen",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1593304942210478080/TUYae5z7_400x400.jpg",
    fallback: "CN",
    tooltip: "Shadcn",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1677042510839857154/Kq4tpySA_400x400.jpg",
    fallback: "AW",
    tooltip: "Adam Wathan",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1783856060249595904/8TfcCN0r_400x400.jpg",
    fallback: "GR",
    tooltip: "Guillermo Rauch",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1534700564810018816/anAuSfkp_400x400.jpg",
    fallback: "JH",
    tooltip: "Jhey",
  },
];

type User = {
  username: string;
  state: Record<string, number>;
};

type Users = Record<string, User>;

function getAvatar(uuid: string) {
  const index =
    Math.abs(
      Array.from(uuid).reduce((acc, char) => acc + char.charCodeAt(0), 0)
    ) % AVATARS.length;
  return AVATARS[index];
}

const renderCursors = (users: Users) => {
  return Object.keys(users).map((uuid: string) => {
    const user = users[uuid];

    return <Cursor key={uuid} point={[user.state.x, user.state.y]} />;
  });
};

const renderUsersList = (users: Users) => {
  return (
    <ul>
      <AvatarGroup variant="motion" className="h-12 -space-x-3">
        {Object.keys(users).map((uuid) => {
          const user = users[uuid];
          const avatar = getAvatar(uuid);
          return (
            <Avatar key={uuid} className="size-12 border-3 border-background">
              <AvatarImage src={avatar.src} />
              <AvatarFallback>
                {user.username.toUpperCase().substring(0, 2)}
              </AvatarFallback>
              <AvatarGroupTooltip>
                <p>{user.username}</p>
              </AvatarGroupTooltip>
            </Avatar>
          );
        })}
      </AvatarGroup>
    </ul>
  );
};

type IHomeProps = {
  username: string;
};

export default function Home({ username }: IHomeProps) {
  const WS_URL = "ws://127.0.0.1:8001";
  const { sendJsonMessage, lastJsonMessage } = useWebSocket(WS_URL, {
    queryParams: { username },
  });

  const THROTTLE = 50;
  const sendMessageThrottled = React.useRef(
    throttle(sendJsonMessage, THROTTLE)
  );

  React.useEffect(() => {
    sendJsonMessage({
      x: 0,
      y: 0,
    });
    window.addEventListener("mousemove", (e) => {
      sendMessageThrottled.current({
        x: e.clientX,
        y: e.clientY,
      });
    });
  }, []);

  if (lastJsonMessage) {
    return (
      <div className="relative">
        {renderCursors(lastJsonMessage as Users)}
        {renderUsersList(lastJsonMessage as Users)}
        <div className="flex h-auto flex-col space-y-4">
          <div className="min-h-96 flex-1 p-4" />
          <div className="flex items-center space-x-2">
            <Button>Submit</Button>
            <Button variant="secondary">
              <span className="sr-only">Show history</span>
              <RotateCcw />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <div>Hello, {username}</div>;
}
