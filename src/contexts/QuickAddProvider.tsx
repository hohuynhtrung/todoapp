import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { matchPath, useLocation } from "react-router-dom";
import QuickAddModal from "@/components/app/tasks/QuickAddModal";
import { QuickAddContext, type QuickAddDefaults } from "./quick-add-context";

export function QuickAddProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [state, setState] = useState<{
    open: boolean;
    defaults: QuickAddDefaults;
  }>({
    open: false,
    defaults: {},
  });

  const open = useCallback(
    (defaults: QuickAddDefaults = {}) => {
      const routeProjectId =
        matchPath("/app/project/:projectId", pathname)?.params.projectId ??
        null;
      const routeLabelId = matchPath("/app/label/:labelId", pathname)?.params
        .labelId;
      setState({
        open: true,
        defaults: {
          projectId: routeProjectId,
          labelIds: routeLabelId ? [routeLabelId] : [],
          ...defaults,
        },
      });
    },
    [pathname],
  );
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  // Phím Q mở thêm nhanh (bỏ qua khi đang gõ trong ô nhập)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() !== "q" ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.shiftKey
      )
        return;
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) ||
          el.isContentEditable)
      )
        return;
      e.preventDefault();
      open();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <QuickAddContext.Provider value={value}>
      {children}
      {state.open && (
        <QuickAddModal defaults={state.defaults} onClose={close} />
      )}
    </QuickAddContext.Provider>
  );
}
