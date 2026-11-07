
import { memberActions } from "@/store/member-slice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useHttp } from "./use-http";

export const useAuth = () => {
    const dispatch = useDispatch();
    const { token } = useSelector(state => state.member);

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    const [httpRequest] = useHttp();

    useEffect(() => {
        let cancelled = false;

        const authenticate = async () => {
            // Restore token from localStorage first
            if (!token) {
                const savedToken = localStorage.getItem("jwt-token");

                if (savedToken) {
                    dispatch(memberActions.setToken(savedToken));
                    return;
                }

                dispatch(memberActions.clearMember());
                setIsAuthenticated(false);
                setIsAdmin(false);
                setIsAuthLoading(false);
                return;
            }

            try {
                const { data } = await httpRequest("/authenticate");

                if (cancelled) return;

                dispatch(memberActions.setMember(data.member));

                setIsAuthenticated(true);
                setIsAdmin(data.member.designation === "Admin");

            } catch (error) {
                if (cancelled) return;

                localStorage.removeItem("jwt-token");
                dispatch(memberActions.clearMember());

                setIsAuthenticated(false);
                setIsAdmin(false);

            } finally {
                if (!cancelled) {
                    setIsAuthLoading(false);
                }
            }
        };

        authenticate();

        return () => {
            cancelled = true;
        };

    }, [token]);

    return [isAuthenticated, isAdmin, isAuthLoading];
};
