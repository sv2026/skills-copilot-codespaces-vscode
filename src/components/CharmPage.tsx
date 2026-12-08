import type { Lang } from '../i18n'

const TEXT = {
  en: {
    title: 'Alongside Charm',
    body: 'To help people in danger, we are making a help device that can be built into jewelry, clothing, and more. A Bluetooth sensor connects to a phone to place an emergency call when someone needs it. A hidden charging port powers a small battery, which powers the Bluetooth antenna.',
    alt: 'Hand-drawn sketches of the charm: how a button press reaches the phone, the parts inside, and versions for a bracelet, an earring, and clothing.',
    caption: 'Early sketches. The design may change.',
  },
  es: {
    title: 'Alongside Charm',
    body: 'Para ayudar a las personas en peligro, estamos creando un dispositivo de ayuda que se puede poner en joyas, ropa y más. Un sensor Bluetooth se conecta a un teléfono para hacer una llamada de emergencia cuando alguien la necesita. Un puerto de carga escondido da energía a una batería pequeña, que da energía a la antena Bluetooth.',
    alt: 'Dibujos hechos a mano del dije: cómo llega un botón al teléfono, las partes de adentro, y versiones para una pulsera, un arete y ropa.',
    caption: 'Primeros dibujos. El diseño puede cambiar.',
  },
}

export function CharmPage({ lang }: { lang: Lang }) {
  const text = TEXT[lang]
  return (
    <main className="info-page">
      <h2>{text.title}</h2>
      <p>{text.body}</p>
      <figure>
        <img src="/charm-sketches.jpg" alt={text.alt} />
        <figcaption>{text.caption}</figcaption>
      </figure>
    </main>
  )
}
