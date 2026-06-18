import { redirect } from "next/navigation";

// Esta ruta está obsoleta. El perfil ahora se accede via /[username]
export default function UsernamePage() {
  redirect("/");
}
