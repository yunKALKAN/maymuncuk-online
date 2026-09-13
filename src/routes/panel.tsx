import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { CikoOperator } from "@/components/ciko/operator";
import { LandingDialogs } from "@/components/landing/dialogs";
import { WorkspaceApp } from "@/components/panel/workspace-app";
import { Button } from "@/components/ui/button";
import { useUi } from "@/store/ui";
import { useWorkspace } from "@/store/workspace";

export const Route = createFileRoute("/panel")({ component: PanelPage });

function PanelPage() {
  const hydrate = useWorkspace((s) => s.hydrate);
  const hydrated = useWorkspace((s) => s.hydrated);
  const workspace = useWorkspace((s) => s.workspace);
  const openAuth = useUi((s) => s.openAuth);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background text-muted-foreground">
        Demo yükleniyor…
      </div>
    );
  }

  if (!workspace) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background px-6 text-center">
        <p className="font-display text-2xl font-semibold">Örnek önizleme</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Bu ekran örnek veridir. Gerçek çalışma alanı SpeakAndGoPanel.info
          üzerindedir. Denemek için bir sektör seçin veya hesap açın.
        </p>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to="/">Ana sayfa</Link>
          </Button>
          <Button onClick={() => openAuth("register")}>Ücretsiz başla</Button>
        </div>
        <LandingDialogs />
        <Toaster theme="dark" position="bottom-center" />
      </div>
    );
  }

  return (
    <>
      <div className="border-b border-border bg-surface px-4 py-2 text-center text-xs text-muted-foreground">
        Örnek önizleme — rakamlar demo. Gerçek panel SpeakAndGoPanel.info
        üzerindedir.
      </div>
      <WorkspaceApp workspace={workspace} />
      <CikoOperator
        mode="panel"
        sectorId={workspace.sectorId}
        businessName={workspace.businessName}
      />
      <Toaster theme="dark" position="bottom-center" />
    </>
  );
}
