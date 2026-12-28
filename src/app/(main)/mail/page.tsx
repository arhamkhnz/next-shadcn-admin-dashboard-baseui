import { getValueFromCookie } from "@/server/server-actions";

import { mails } from "./_components/data";
import { MailComponent } from "./_components/mail";
import { formatMailDates } from "./_components/mail-dates";
import { getMailLayout, MAIL_LAYOUT_COOKIE } from "./_components/mail-layout-config";

export default async function Page() {
  const layoutCookie = await getValueFromCookie(MAIL_LAYOUT_COOKIE);
  const now = new Date();
  const messages = mails.map((mail) => ({ ...mail, ...formatMailDates(mail.receivedAt, now) }));

  return (
    <div className="h-dvh min-h-0 overflow-hidden">
      <MailComponent mails={messages} defaultLayout={getMailLayout(layoutCookie)} />
    </div>
  );
}
