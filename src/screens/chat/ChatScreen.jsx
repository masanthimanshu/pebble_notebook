import { useParams } from "react-router-dom";

export default function ChatScreen() {
  const { chatId } = useParams();

  return <div>ChatScreen - {chatId}</div>;
}
