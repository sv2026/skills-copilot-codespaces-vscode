import type { Lang } from '../i18n'

const TEXT = {
  en: {
    title: 'Know the signs',
    safeTitle: 'What a safe home looks like',
    safe1: 'Everyone deserves to feel safe and loved at home.',
    safe2: 'In a safe home, people talk about feelings. They solve problems with respect. Even when someone is mad, they are still kind.',
    dvTitle: 'What is domestic violence?',
    dv1: 'Domestic violence is when someone uses fear, threats, or force to control a person they live with or are close to.',
    unPre: 'The United Nations says it is',
    unLink: 'a pattern of abusive behavior used to gain or keep power and control',
    unPost: 'over a partner, a family member, or someone close.',
    looksTitle: 'What it looks like',
    looks1: 'It is not only hitting. Words and fear can hurt just as much.',
    looks: [
      'Hitting, pushing, kicking, or throwing things',
      'Yelling at you or making you feel worthless',
      'Threats, like taking your money or your visa',
      'Keeping you away from family and friends',
      'Breaking your things',
    ],
    powerTitle: 'Power and control',
    power1: 'Abuse is often about control. The person makes you afraid so they stay in charge. Hitting is often used to keep that control.',
    power2: 'Control can look like this. This is why leaving can be so hard. Help is out there.',
    tactics: [
      ['Scaring you', 'Acting angry or dangerous so you are afraid to speak up.'],
      ['Putting you down', 'Insults, name-calling, or making you feel small.'],
      ['Cutting you off', 'Deciding who you see, where you go, and who you talk to.'],
      ['Controlling money', 'Taking your pay, hiding money, or keeping you from working.'],
      ['Using the kids', 'Threatening to take them or using them to make you do things.'],
      ['Making threats', 'Saying they will hurt you, themselves, or someone you love.'],
      ['Blaming you', 'Saying it did not happen, it is no big deal, or it is your fault.'],
      ['Pushing you', 'Making you do things you do not want to do.'],
      ['Using gender or roles', 'Saying they make all the choices, or treating you like a servant, because of who you are.'],
    ],
    wheelLinkPre: 'The Domestic Abuse Intervention Programs made a well-known picture of these called the',
    wheelLink: 'Power and Control Wheel',
    faultTitle: 'It is never your fault',
    fault: ['Nobody deserves to be hurt.', 'It can happen to anyone.', 'You are not alone. Ask for help.'],
    helpTitle: 'Get help',
    help1: 'If you or someone you know feels unsafe at home, do not keep it a secret. Use the phone numbers at the top of this page.',
    kingPre: 'In King County, you can also call LifeWire at',
    kingMid: 'or visit',
  },
  es: {
    title: 'Conoce las señales',
    safeTitle: 'Cómo es un hogar seguro',
    safe1: 'Todos merecen sentirse seguros y queridos en casa.',
    safe2: 'En un hogar seguro, las personas hablan de lo que sienten. Resuelven los problemas con respeto. Aun cuando alguien está enojado, sigue siendo amable.',
    dvTitle: '¿Qué es la violencia doméstica?',
    dv1: 'La violencia doméstica es cuando alguien usa el miedo, las amenazas o la fuerza para controlar a una persona con quien vive o con quien tiene una relación cercana.',
    unPre: 'Las Naciones Unidas dicen que es',
    unLink: 'un patrón de conducta abusiva para tener y mantener el poder y el control',
    unPost: 'sobre una pareja, un familiar o alguien cercano.',
    looksTitle: 'Cómo se ve',
    looks1: 'No es solo golpear. Las palabras y el miedo pueden doler igual.',
    looks: [
      'Golpear, empujar, patear o lanzar cosas',
      'Gritarte o hacerte sentir que no vales nada',
      'Amenazas, como quitarte tu dinero o tu visa',
      'Mantenerte lejos de tu familia y tus amigos',
      'Romper tus cosas',
    ],
    powerTitle: 'Poder y control',
    power1: 'El abuso casi siempre trata de control. La persona te da miedo para seguir al mando. Los golpes se usan muchas veces para mantener ese control.',
    power2: 'El control puede verse así. Por eso irse puede ser tan difícil. Hay ayuda disponible.',
    tactics: [
      ['Darte miedo', 'Actuar enojado o peligroso para que tengas miedo de hablar.'],
      ['Hacerte sentir poca cosa', 'Insultos, apodos o hacerte sentir pequeño o pequeña.'],
      ['Aislarte', 'Decidir a quién ves, adónde vas y con quién hablas.'],
      ['Controlar el dinero', 'Quedarse con tu pago, esconder el dinero o no dejarte trabajar.'],
      ['Usar a los hijos', 'Amenazar con quitártelos o usarlos para que hagas cosas.'],
      ['Hacer amenazas', 'Decir que te harán daño a ti, a sí mismos o a alguien que quieres.'],
      ['Culparte', 'Decir que no pasó, que no es para tanto o que es tu culpa.'],
      ['Presionarte', 'Obligarte a hacer cosas que no quieres hacer.'],
      ['Usar el género o los roles', 'Decir que ellos toman todas las decisiones, o tratarte como sirviente o sirvienta, por quién eres.'],
    ],
    wheelLinkPre: 'Los Domestic Abuse Intervention Programs crearon un dibujo muy conocido sobre esto, llamado la',
    wheelLink: 'Rueda de Poder y Control (en inglés)',
    faultTitle: 'Nunca es tu culpa',
    fault: ['Nadie merece que le hagan daño.', 'Le puede pasar a cualquiera.', 'No estás solo ni sola. Pide ayuda.'],
    helpTitle: 'Busca ayuda',
    help1: 'Si tú o alguien que conoces no se siente seguro en casa, no lo guardes en secreto. Usa los números de teléfono que están arriba en esta página.',
    kingPre: 'En el condado de King, también puedes llamar a LifeWire al',
    kingMid: 'o visitar',
  },
}

export function LearnPage({ lang }: { lang: Lang }) {
  const x = TEXT[lang]
  return (
    <main className="info-page">
      <h2>{x.title}</h2>

      <section>
        <h3>{x.safeTitle}</h3>
        <p>{x.safe1}</p>
        <p>{x.safe2}</p>
      </section>

      <section>
        <h3>{x.dvTitle}</h3>
        <p>{x.dv1}</p>
        <p>
          {x.unPre}{' '}
          <a href="https://www.un.org/en/coronavirus/what-is-domestic-abuse" target="_blank" rel="noreferrer">
            {x.unLink}
          </a>{' '}
          {x.unPost}
        </p>
      </section>

      <section>
        <h3>{x.looksTitle}</h3>
        <p>{x.looks1}</p>
        <ul>{x.looks.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section>
        <h3>{x.powerTitle}</h3>
        <p>{x.power1}</p>
        <p>{x.power2}</p>
        <ul className="tactic-list">
          {x.tactics.map(([name, text]) => (
            <li key={name}><strong>{name}.</strong> {text}</li>
          ))}
        </ul>
        <p>
          {x.wheelLinkPre}{' '}
          <a href="https://theduluthmodel.org/wheels/" target="_blank" rel="noreferrer">{x.wheelLink}</a>.
        </p>
      </section>

      <section>
        <h3>{x.faultTitle}</h3>
        <ul>{x.fault.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section>
        <h3>{x.helpTitle}</h3>
        <p>{x.help1}</p>
        <p>
          {x.kingPre} <a href="tel:4255628840">(425) 562-8840</a> {x.kingMid}{' '}
          <a href="https://lifewire.org/" target="_blank" rel="noreferrer">lifewire.org</a>.
        </p>
      </section>
    </main>
  )
}
