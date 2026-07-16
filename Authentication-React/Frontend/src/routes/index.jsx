import { createFileRoute } from "@tanstack/react-router";
import { ProfileComponent } from "./Profile";
export const Route = createFileRoute("/")({ component: ProfileComponent });
