import apiClient from "@/lib/apiClient";

export interface IChatBotPayload {
    message: string;
}

export interface IChatBotResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: string;
}

export function getChatBotResponse(payload: IChatBotPayload) {
    return apiClient<IChatBotResponse>("/chat", {
        method: "POST",
        body: payload,
    });
}