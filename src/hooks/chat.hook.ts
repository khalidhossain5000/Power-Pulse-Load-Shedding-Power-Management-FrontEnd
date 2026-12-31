import { getChatBotResponse } from "@/api";
import { useMutation } from "@tanstack/react-query";

export function useChatBotResponse() {
    return useMutation({
        mutationFn: getChatBotResponse,
    });
}
