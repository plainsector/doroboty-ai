import { useState } from "react";
import { Link } from "react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { currentPerson } from "./model";
import { usePrototype } from "./store";

import "./publication-review.css";

const channels = ["DoRoboty.ai", "Inny portal", "Wstrzymuję publikację"];

export function PublicationReview() {
  const { state } = usePrototype();
  const [before, setBefore] = useState("");
  const [after, setAfter] = useState("");
  const [reason, setReason] = useState("");
  const [done, setDone] = useState(false);
  if (currentPerson(state)?.id !== "employer-brightlabs")
    return (
      <Link to="/auth/sign-in?audience=employer&next=/app/bilans">
        Otwórz bilans jako rekruterka BrightLabs →
      </Link>
    );
  return (
    <>
      <section className="publication-report space-y-5">
        <p className="review-label">BrightLabs / Bilans publikacji / Październik 2026</p>
        <h1>AI Engineer</h1>
        <p>
          Masz zgodę na kolejny podobny wakat. Poprzednia publikacja kosztowała 1 620 zł netto i
          przyniosła 24 aplikacje. W tym scenariuszu oba portale kosztują po 1 620 zł netto.
        </p>
        {before && (
          <section aria-label="Wynik poprzedniej rekrutacji" className="review-results">
            <div className="publication-outcome">
              <h4>Przejścia do kolejnego etapu</h4>
              <strong className="publication-total">
                2 <small>z 24</small>
              </strong>
              <p>Tyle osób przeszło dalej po rozmowie z zespołem.</p>
              <div aria-hidden="true" className="publication-dots">
                {Array.from({ length: 24 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <p>2 przeszły dalej · 4 pozostałe po rozmowie · 18 bez rozmowy</p>
            </div>
            <aside>
              <p className="review-label">Przebieg rekrutacji</p>
              <h2>Po rozmowach</h2>
              <dl>
                {[
                  ["Odbyte rozmowy", 6],
                  ["Przejścia dalej", 2],
                  ["Odmowy", 3],
                  ["Brak decyzji", 1],
                ].map(([label, count]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{count}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </section>
        )}
        {done ? (
          <section aria-live="polite" className="space-y-3">
            <h3 className="text-xl">Twoja decyzja</h3>
            <p>
              Przed bilansem: <strong>{before}</strong> · Po bilansie: <strong>{after}</strong>
            </p>
            <p>Uzasadnienie: {reason}</p>
            {after === "DoRoboty.ai" && (
              <a className={buttonVariants()} href="/dla-firm/ogloszenie.html?plan=jedno">
                Przygotuj kolejne ogłoszenie
              </a>
            )}
            <Link className={buttonVariants({ variant: "outline" })} to="/app/oferty">
              Wróć do moich ofert
            </Link>
          </section>
        ) : (
          <form
            key={before || "start"}
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              const choice = String(new FormData(event.currentTarget).get("channel"));
              if (!before) setBefore(choice);
              else {
                setAfter(choice);
                setDone(true);
              }
            }}
          >
            <fieldset className="space-y-2">
              <legend className="mb-2 text-xl">
                {before
                  ? "Po poznaniu wyniku — gdzie opublikujesz ofertę?"
                  : "Gdzie opublikujesz nową ofertę?"}
              </legend>
              {channels.map((channel) => (
                <label key={channel} className="mr-5 inline-flex items-center gap-2">
                  <input required name="channel" type="radio" value={channel} />
                  {channel}
                </label>
              ))}
            </fieldset>
            {before && (
              <label className="block">
                Co zdecydowało o Twoim wyborze?
                <Textarea
                  required
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                />
              </label>
            )}
            <Button type="submit" disabled={!!before && !reason.trim()}>
              {before ? "Podsumuj wybór" : "Pokaż wynik rekrutacji"}
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
