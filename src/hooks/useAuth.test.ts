import { createElement, ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { describe, expect, jest, test } from "@jest/globals";
import useAuth from "./useAuth";
import { AuthContext } from "../context/AuthContext";

// Keep the real context, without starting Firebase
jest.mock("firebase/auth", () => ({}));
jest.mock("../firebase/firebase", () => ({ auth: {} }));

describe("useAuth", () => {
    test("throws when used outside AuthProvider", () => {
        const consoleError = jest
            .spyOn(console, "error")
            .mockImplementation(() => {});
        expect(() => renderHook(() => useAuth())).toThrow(
            "useAuth must be used within an AuthProvider"
        );
        consoleError.mockRestore();
    });

    test("returns the auth context value", () => {
        const value = {
            user: null,
            loading: false,
            login: async () => {},
            loginWithGoogle: async () => {},
            logout: async () => {},
            refreshUser: async () => null,
        };
        const wrapper = ({ children }: { children: ReactNode }) =>
            createElement(AuthContext.Provider, { value }, children);
        const { result } = renderHook(() => useAuth(), { wrapper });
        expect(result.current).toBe(value);
    });
});
