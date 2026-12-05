// Heatglass site: the page Polar sends the buyer to after checkout. The app turns Pro on by itself;
// this page only says so. ?already=1: this Mac had already bought Pro, so no new payment was taken. Needs shell.js.

const already = new URLSearchParams(location.search).has("already");

HG.page({
  en: already
    ? { docTitle: "Heatglass Pro", title: "You already have Pro", lead: "This Mac has already bought Heatglass Pro, so nothing was charged.",
        body: "Go back to Heatglass: Pro is on, or turns on in a few seconds.", help: "If it isn't, open Settings → Heatglass Pro and click Restore purchase." }
    : { docTitle: "Thank you — Heatglass", title: "Thank you!", lead: "Your payment went through.",
        body: "Go back to Heatglass: Pro turns on by itself on this Mac within a few seconds.", help: "If it doesn't, open Settings → Heatglass Pro in Heatglass and click Restore purchase." },
  tr: already
    ? { docTitle: "Heatglass Pro", title: "Pro zaten sende", lead: "Bu Mac Heatglass Pro'yu daha önce satın almış, yeniden ödeme alınmadı.",
        body: "Heatglass'a dön: Pro açık ya da birkaç saniye içinde açılacak.", help: "Açılmazsa Ayarlar → Heatglass Pro'da Satın alımı geri yükle'ye tıkla." }
    : { docTitle: "Teşekkürler — Heatglass", title: "Teşekkürler!", lead: "Ödemen alındı.",
        body: "Heatglass'a dön: Pro birkaç saniye içinde bu Mac'te kendiliğinden açılacak.", help: "Açılmazsa Heatglass'ta Ayarlar → Heatglass Pro'da Satın alımı geri yükle'ye tıkla." },
  de: already
    ? { docTitle: "Heatglass Pro", title: "Sie haben Pro schon", lead: "Dieser Mac hat Heatglass Pro bereits gekauft, es wurde nichts berechnet.",
        body: "Kehren Sie zu Heatglass zurück: Pro ist aktiv oder schaltet sich in wenigen Sekunden ein.", help: "Falls nicht, öffnen Sie Einstellungen → Heatglass Pro und klicken Sie auf Kauf wiederherstellen." }
    : { docTitle: "Danke — Heatglass", title: "Danke!", lead: "Ihre Zahlung ist eingegangen.",
        body: "Kehren Sie zu Heatglass zurück: Pro schaltet sich auf diesem Mac in wenigen Sekunden von selbst ein.", help: "Falls nicht, öffnen Sie in Heatglass Einstellungen → Heatglass Pro und klicken Sie auf Kauf wiederherstellen." },
  fr: already
    ? { docTitle: "Heatglass Pro", title: "Vous avez déjà Pro", lead: "Ce Mac a déjà acheté Heatglass Pro, rien n’a été débité.",
        body: "Revenez à Heatglass : Pro est actif ou s’active dans quelques secondes.", help: "Sinon, ouvrez Réglages → Heatglass Pro et cliquez sur Restaurer l’achat." }
    : { docTitle: "Merci — Heatglass", title: "Merci !", lead: "Votre paiement a bien été reçu.",
        body: "Revenez à Heatglass : Pro s’active tout seul sur ce Mac dans quelques secondes.", help: "Sinon, ouvrez Réglages → Heatglass Pro dans Heatglass et cliquez sur Restaurer l’achat." },
  es: already
    ? { docTitle: "Heatglass Pro", title: "Ya tienes Pro", lead: "Este Mac ya compró Heatglass Pro, así que no se cobró nada.",
        body: "Vuelve a Heatglass: Pro está activo o se activará en unos segundos.", help: "Si no, abre Ajustes → Heatglass Pro y haz clic en Restaurar compra." }
    : { docTitle: "Gracias — Heatglass", title: "¡Gracias!", lead: "Tu pago se ha completado.",
        body: "Vuelve a Heatglass: Pro se activará solo en este Mac en unos segundos.", help: "Si no, abre Ajustes → Heatglass Pro en Heatglass y haz clic en Restaurar compra." },
});
