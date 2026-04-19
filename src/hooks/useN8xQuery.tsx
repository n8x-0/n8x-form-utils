import axios from "axios";
import { useEffect, useReducer } from "react";

interface CustomQueryHookState {
    isLoading: boolean,
    error: string,
    data: any
}

const initialState: CustomQueryHookState = {
    isLoading: false,
    error: "",
    data: null
}
const reducer = (state: CustomQueryHookState, action: { type: string, payload?: any }) => {
    switch (action.type) {
        case "CALL":
            return { ...state, isLoading: true, error: "" }
        case "ERROR":
            return { ...state, isLoading: false, error: action.payload }
        case "SUCCESS":
            return { ...state, isLoading: false, data: action.payload }
        default:
            return state
    }
}
const useN8xQuery = (queryService: (...params: any) => Promise<any>, ...queryParams: any) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        const controller = new AbortController();

        dispatch({ type: "CALL" })
            ; (async () => {
                try {
                    const data = await queryService(...queryParams, { signal: controller.signal });
                    dispatch({ type: "SUCCESS", payload: data.data })
                } catch (error) {
                    let message = ""
                    if (axios.isAxiosError(error)) {
                        message =
                            Array.isArray(error.response?.data.message) ? error.response?.data?.message?.[0] :
                                error.response?.data?.message ||
                                error.message;
                    } else if (error instanceof Error) {
                        message = error.message;
                    }
                    if (axios.isCancel(error)) {
                        dispatch({ type: "ERROR", payload: "Request Canceled" });
                        return;
                    }
                    if (error instanceof Error) {
                        dispatch({ type: "ERROR", payload: message });
                    }
                }
            })()

        // cleanup
        return () => controller.abort();
    }, [])

    return { ...state }
}

export default useN8xQuery