import { Detail, LaunchProps } from "@raycast/api";

export default function Command(props: LaunchProps) {
  const { fallbackText } = props.arguments;
  return <Detail markdown={fallbackText || "# Hello"} />;
}
