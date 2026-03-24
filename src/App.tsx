import React, { useState } from 'react'

const T = {
  fr: {
    appName: 'Zakat al-Maal',
    tabs: ['Calcul', 'Dons', 'Historique', 'Statistiques', 'Al-Fitr', 'Conseiller'],
    nisab: 'Nisab (85g or)', goldPrice: "Prix de l'or (€/g)", totalAssets: 'Total de vos biens',
    zakatDue: 'Zakat due (2.5%)', aboveNisab: 'Au-dessus du Nisab ✓', belowNisab: 'En dessous du Nisab',
    categories: { cash: 'Liquidités', gold: 'Or & Argent', stocks: 'Actions & Investissements', business: 'Biens commerciaux', property: 'Immobilier locatif', debt: 'Créances' },
    addDon: 'Ajouter un don', association: 'Association', amount: 'Montant (€)', date: 'Date', note: 'Note',
    save: 'Enregistrer', cancel: 'Annuler', totalDons: 'Total des dons', remaining: 'Restant à donner', paid: 'Payé',
    history: 'Historique', noHistory: 'Aucun historique', noDons: 'Aucun don enregistré', exportPDF: 'Exporter PDF',
    saveCalc: 'Sauvegarder', fitr: 'Zakat al-Fitr', fitrDesc: "Obligatoire pour chaque membre avant l'Aïd",
    fitrAmount: 'Montant par personne', members: 'Nombre de personnes', fitrTotal: 'Total Zakat al-Fitr',
    advisor: 'Conseiller Zakat', questions: 'Questions fréquentes', stats: 'Statistiques',
    totalCalculated: 'Total calculé', totalDonated: 'Total donné', yearlyView: 'Vue annuelle', delete: 'Supprimer',
  },
  en: {
    appName: 'Zakat al-Maal',
    tabs: ['Calculate', 'Donations', 'History', 'Statistics', 'Al-Fitr', 'Advisor'],
    nisab: 'Nisab (85g gold)', goldPrice: 'Gold price (€/g)', totalAssets: 'Total assets',
    zakatDue: 'Zakat due (2.5%)', aboveNisab: 'Above Nisab ✓', belowNisab: 'Below Nisab',
    categories: { cash: 'Cash & Bank', gold: 'Gold & Silver', stocks: 'Stocks & Investments', business: 'Business goods', property: 'Rental property', debt: 'Receivables' },
    addDon: 'Add donation', association: 'Organisation', amount: 'Amount (€)', date: 'Date', note: 'Note',
    save: 'Save', cancel: 'Cancel', totalDons: 'Total donations', remaining: 'Remaining', paid: 'Paid',
    history: 'History', noHistory: 'No history yet', noDons: 'No donations yet', exportPDF: 'Export PDF',
    saveCalc: 'Save calculation', fitr: 'Zakat al-Fitr', fitrDesc: 'Due for each family member before Eid',
    fitrAmount: 'Amount per person', members: 'Number of people', fitrTotal: 'Total Zakat al-Fitr',
    advisor: 'Zakat Advisor', questions: 'Frequently asked questions', stats: 'Statistics',
    totalCalculated: 'Total calculated', totalDonated: 'Total donated', yearlyView: 'Yearly view', delete: 'Delete',
  },
  ar: {
    appName: 'زكاة المال',
    tabs: ['الحساب', 'التبرعات', 'السجل', 'الإحصاء', 'الفطر', 'المستشار'],
    nisab: 'النصاب (85غ ذهب)', goldPrice: 'سعر الذهب (€/غ)', totalAssets: 'إجمالي الأصول',
    zakatDue: 'الزكاة الواجبة (2.5%)', aboveNisab: 'فوق النصاب ✓', belowNisab: 'دون النصاب',
    categories: { cash: 'النقد والبنك', gold: 'الذهب والفضة', stocks: 'الأسهم والاستثمارات', business: 'البضائع التجارية', property: 'العقارات المؤجرة', debt: 'الديون المستحقة' },
    addDon: 'إضافة تبرع', association: 'الجمعية', amount: 'المبلغ (€)', date: 'التاريخ', note: 'ملاحظة',
    save: 'حفظ', cancel: 'إلغاء', totalDons: 'إجمالي التبرعات', remaining: 'المتبقي', paid: 'المدفوع',
    history: 'السجل', noHistory: 'لا يوجد سجل', noDons: 'لا توجد تبرعات', exportPDF: 'تصدير PDF',
    saveCalc: 'حفظ الحساب', fitr: 'زكاة الفطر', fitrDesc: 'واجبة عن كل فرد قبل صلاة العيد',
    fitrAmount: 'المبلغ للفرد', members: 'عدد الأفراد', fitrTotal: 'إجمالي زكاة الفطر',
    advisor: 'مستشار الزكاة', questions: 'الأسئلة الشائعة', stats: 'الإحصاءات',
    totalCalculated: 'إجمالي المحسوب', totalDonated: 'إجمالي المتبرع', yearlyView: 'عرض سنوي', delete: 'حذف',
  },
}

const FAQ = {
  fr: [
    { q: "Qu'est-ce que le Nisab ?", a: "Le Nisab est le seuil minimum de richesse à partir duquel la Zakat devient obligatoire. Il est équivalent à 85g d'or pur." },
    { q: "Quand payer la Zakat ?", a: "La Zakat est due après une année lunaire complète (Hawl) de possession des biens au-dessus du Nisab." },
    { q: "Qui peut recevoir la Zakat ?", a: "Les 8 catégories mentionnées dans le Coran : les pauvres, les nécessiteux, les collecteurs de Zakat, ceux dont les cœurs sont à gagner, les esclaves, les débiteurs, la cause d'Allah, et les voyageurs." },
    { q: "Les dettes réduisent-elles la Zakat ?", a: "Oui, vous pouvez déduire vos dettes à court terme du total de vos biens avant de calculer la Zakat." },
    { q: "Zakat sur l'or non porté ?", a: "Oui, tout l'or possédé (bijoux inclus selon la majorité des savants) est soumis à la Zakat si le total dépasse le Nisab." },
  ],
  en: [
    { q: "What is the Nisab?", a: "The Nisab is the minimum threshold of wealth above which Zakat becomes obligatory. It is equivalent to 85g of pure gold." },
    { q: "When to pay Zakat?", a: "Zakat is due after a complete lunar year (Hawl) of owning wealth above the Nisab." },
    { q: "Who can receive Zakat?", a: "The 8 categories in the Quran: the poor, the needy, Zakat collectors, those whose hearts are to be won, slaves, debtors, the cause of Allah, and travelers." },
    { q: "Do debts reduce Zakat?", a: "Yes, you can deduct your short-term debts from your total assets before calculating Zakat." },
    { q: "Zakat on unworn gold?", a: "Yes, all owned gold (including jewelry per most scholars) is subject to Zakat if the total exceeds the Nisab." },
  ],
  ar: [
    { q: "ما هو النصاب؟", a: "النصاب هو الحد الأدنى من الثروة الذي تجب عنده الزكاة، ويعادل 85 غراماً من الذهب الخالص." },
    { q: "متى تُدفع الزكاة؟", a: "تجب الزكاة بعد مرور حول كامل على امتلاك المال فوق النصاب." },
    { q: "من يستحق الزكاة؟", a: "الأصناف الثمانية: الفقراء، والمساكين، والعاملون عليها، والمؤلفة قلوبهم، والرقاب، والغارمون، وفي سبيل الله، وابن السبيل." },
    { q: "هل تُخصم الديون؟", a: "نعم، يمكن خصم الديون قصيرة الأجل من إجمالي الأصول قبل حساب الزكاة." },
    { q: "زكاة الذهب غير المُستعمل؟", a: "نعم، جميع الذهب المملوك تجب فيه الزكاة إذا بلغ النصاب وفق جمهور العلماء." },
  ],
}

const G = {
  bg: '#0f2027', bg2: '#1a2f3a', bg3: '#243b47',
  gold: '#c9a84c', goldLight: '#e8c97a',
  text: '#e8e0d0', textMuted: '#8a9ba8',
  success: '#4caf82', danger: '#e05c5c',
  border: 'rgba(201,168,76,0.2)',
}

const s = {
  app: { minHeight: '100vh', background: G.bg, color: G.text, fontFamily: "'Segoe UI', system-ui, sans-serif" },
  header: { background: `linear-gradient(135deg, ${G.bg2}, ${G.bg3})`, borderBottom: `1px solid ${G.border}`, padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  tabs: { display: 'flex', overflowX: 'auto', background: G.bg2, borderBottom: `1px solid ${G.border}`, padding: '0 0.5rem' },
  tab: (a) => ({ padding: '0.75rem 1rem', cursor: 'pointer', borderBottom: a ? `2px solid ${G.gold}` : '2px solid transparent', color: a ? G.gold : G.textMuted, fontWeight: a ? 600 : 400, whiteSpace: 'nowrap', fontSize: 13, background: 'none', border: 'none', borderBottom: a ? `2px solid ${G.gold}` : '2px solid transparent' }),
  content: { padding: '1.5rem', maxWidth: 600, margin: '0 auto' },
  card: { background: G.bg2, borderRadius: 12, border: `1px solid ${G.border}`, padding: '1.25rem', marginBottom: '1rem' },
  label: { fontSize: 12, color: G.textMuted, marginBottom: 4, display: 'block' },
  input: { width: '100%', background: G.bg3, border: `1px solid ${G.border}`, borderRadius: 8, padding: '0.6rem 0.8rem', color: G.text, fontSize: 14, boxSizing: 'border-box' },
  btn: (v = 'primary') => ({ padding: '0.7rem 1.5rem', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, background: v === 'primary' ? G.gold : v === 'danger' ? G.danger : G.bg3, color: v === 'primary' ? G.bg : G.text }),
  row: { display: 'flex', gap: '0.75rem', alignItems: 'center' },
  badge: (c) => ({ background: c + '22', color: c, padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, display: 'inline-block' }),
  stat: { textAlign: 'center', flex: 1 },
  statVal: { fontSize: 22, fontWeight: 700, color: G.gold },
  statLbl: { fontSize: 11, color: G.textMuted, marginTop: 2 },
  secTitle: { fontSize: 13, color: G.gold, fontWeight: 600, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: 1 },
  faqItem: { background: G.bg3, borderRadius: 8, marginBottom: 8, overflow: 'hidden' },
  faqQ: { padding: '0.9rem 1rem', cursor: 'pointer', fontWeight: 500, fontSize: 14, display: 'flex', justifyContent: 'space-between' },
  faqA: { padding: '0 1rem 0.9rem', fontSize: 13, color: G.textMuted, lineHeight: 1.6 },
  donRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: `1px solid ${G.border}` },
  bar: { height: 8, borderRadius: 4, background: G.bg3, overflow: 'hidden', marginTop: 8 },
  fill: (p) => ({ height: '100%', width: `${Math.min(p, 100)}%`, background: `linear-gradient(90deg, ${G.gold}, ${G.goldLight})`, borderRadius: 4, transition: 'width 0.5s' }),
}

export default function App() {
  const [lang, setLang] = useState('fr')
  const [tab, setTab] = useState(0)
  const [goldPrice, setGoldPrice] = useState(58)
  const [assets, setAssets] = useState({ cash: '', gold: '', stocks: '', business: '', property: '', debt: '' })
  const [expanded, setExpanded] = useState({})
  const [dons, setDons] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ association: '', amount: '', date: new Date().toISOString().split('T')[0], note: '' })
  const [history, setHistory] = useState([])
  const [fitrN, setFitrN] = useState(1)
  const [fitrA, setFitrA] = useState(7)
  const [openFaq, setOpenFaq] = useState(null)

  const t = T[lang]
  const isRTL = lang === 'ar'
  const nisab = goldPrice * 85
  const total = Object.values(assets).reduce((s, v) => s + (parseFloat(v) || 0), 0)
  const zakat = total >= nisab ? total * 0.025 : 0
  const totalDons = dons.reduce((s, d) => s + parseFloat(d.amount || 0), 0)
  const remaining = Math.max(0, zakat - totalDons)
  const pct = zakat > 0 ? (totalDons / zakat) * 100 : 0

  const saveCalc = () => total > 0 && setHistory(h => [{ date: new Date().toLocaleDateString(lang), total, zakat, id: Date.now() }, ...h])
  const addDon = () => {
    if (!form.amount || !form.association) return
    setDons(d => [{ ...form, id: Date.now() }, ...d])
    setForm({ association: '', amount: '', date: new Date().toISOString().split('T')[0], note: '' })
    setShowForm(false)
  }
  const exportPDF = () => {
    const txt = `ZAKAT AL-MAAL — ${new Date().toLocaleDateString()}\n${'='.repeat(40)}\nTotal : ${total.toFixed(2)} €\nNisab : ${nisab.toFixed(2)} €\nZakat : ${zakat.toFixed(2)} €\nDons : ${totalDons.toFixed(2)} €\n\nDONS :\n${dons.map(d => `- ${d.date} | ${d.association} | ${d.amount}€`).join('\n')}`
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([txt], { type: 'text/plain' })), download: `zakat-${Date.now()}.txt` })
    a.click()
  }

  const TabCalc = () => (
    <div>
      <div style={s.card}>
        <div style={{ ...s.row, marginBottom: '1rem' }}>
          <div style={{ flex: 1 }}><label style={s.label}>{t.goldPrice}</label><input style={s.input} type="number" value={goldPrice} onChange={e => setGoldPrice(+e.target.value)} /></div>
          <div style={{ flex: 1, textAlign: 'right' }}><div style={s.label}>{t.nisab}</div><div style={{ fontWeight: 700, color: G.gold, fontSize: 18 }}>{nisab.toFixed(0)} €</div></div>
        </div>
        <div style={s.badge(total >= nisab ? G.success : G.danger)}>{total >= nisab ? t.aboveNisab : t.belowNisab}</div>
      </div>
      {Object.keys(assets).map(key => (
        <div key={key} style={s.card}>
          <div style={{ ...s.row, cursor: 'pointer' }} onClick={() => setExpanded(e => ({ ...e, [key]: !e[key] }))}>
            <span style={{ flex: 1, fontWeight: 500 }}>{t.categories[key]}</span>
            <span style={{ color: G.gold, fontWeight: 600 }}>{assets[key] ? parseFloat(assets[key]).toFixed(2) + ' €' : '—'}</span>
            <span style={{ color: G.textMuted, marginLeft: 8 }}>{expanded[key] ? '▲' : '▼'}</span>
          </div>
          {expanded[key] && <div style={{ marginTop: '0.75rem' }}><input style={s.input} type="number" placeholder="0.00 €" value={assets[key]} onChange={e => setAssets(a => ({ ...a, [key]: e.target.value }))} /></div>}
        </div>
      ))}
      <div style={{ ...s.card, textAlign: 'center' }}>
        <div style={s.label}>{t.totalAssets}</div>
        <div style={{ fontSize: 28, fontWeight: 700 }}>{total.toFixed(2)} €</div>
        <div style={{ marginTop: '0.5rem', fontSize: 13, color: G.textMuted }}>{t.zakatDue}</div>
        <div style={{ fontSize: 32, fontWeight: 800, color: G.gold, margin: '0.25rem 0' }}>{zakat.toFixed(2)} €</div>
        <div style={{ ...s.row, justifyContent: 'center', gap: '0.75rem', marginTop: '1rem' }}>
          <button style={s.btn()} onClick={saveCalc}>{t.saveCalc}</button>
          <button style={s.btn('secondary')} onClick={exportPDF}>{t.exportPDF}</button>
        </div>
      </div>
    </div>
  )

  const TabDons = () => (
    <div>
      <div style={s.card}>
        <div style={{ ...s.row, justifyContent: 'space-around', marginBottom: '1rem' }}>
          <div style={s.stat}><div style={s.statVal}>{zakat.toFixed(0)}€</div><div style={s.statLbl}>{t.zakatDue}</div></div>
          <div style={s.stat}><div style={{ ...s.statVal, color: G.success }}>{totalDons.toFixed(0)}€</div><div style={s.statLbl}>{t.paid}</div></div>
          <div style={s.stat}><div style={{ ...s.statVal, color: remaining > 0 ? G.danger : G.success }}>{remaining.toFixed(0)}€</div><div style={s.statLbl}>{t.remaining}</div></div>
        </div>
        <div style={s.bar}><div style={s.fill(pct)} /></div>
        <div style={{ fontSize: 11, color: G.textMuted, marginTop: 4, textAlign: 'right' }}>{Math.round(pct)}% {t.paid}</div>
      </div>
      <button style={{ ...s.btn(), width: '100%', marginBottom: '1rem' }} onClick={() => setShowForm(true)}>+ {t.addDon}</button>
      {showForm && (
        <div style={s.card}>
          <div style={{ marginBottom: '0.75rem' }}><label style={s.label}>{t.association}</label><input style={s.input} value={form.association} onChange={e => setForm(f => ({ ...f, association: e.target.value }))} /></div>
          <div style={{ ...s.row, marginBottom: '0.75rem' }}>
            <div style={{ flex: 1 }}><label style={s.label}>{t.amount}</label><input style={s.input} type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} /></div>
            <div style={{ flex: 1 }}><label style={s.label}>{t.date}</label><input style={s.input} type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} /></div>
          </div>
          <div style={{ marginBottom: '0.75rem' }}><label style={s.label}>{t.note}</label><input style={s.input} value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} /></div>
          <div style={s.row}><button style={s.btn()} onClick={addDon}>{t.save}</button><button style={s.btn('secondary')} onClick={() => setShowForm(false)}>{t.cancel}</button></div>
        </div>
      )}
      {dons.length === 0 ? <div style={{ textAlign: 'center', color: G.textMuted, padding: '2rem' }}>{t.noDons}</div>
        : dons.map(d => (
          <div key={d.id} style={s.donRow}>
            <div><div style={{ fontWeight: 500 }}>{d.association}</div><div style={{ fontSize: 12, color: G.textMuted }}>{d.date}{d.note ? ' · ' + d.note : ''}</div></div>
            <div style={s.row}><span style={{ color: G.success, fontWeight: 700 }}>{parseFloat(d.amount).toFixed(2)} €</span><button style={{ background: 'none', border: 'none', color: G.danger, cursor: 'pointer', fontSize: 16 }} onClick={() => setDons(ds => ds.filter(x => x.id !== d.id))}>✕</button></div>
          </div>
        ))}
    </div>
  )

  const TabHistory = () => (
    <div>
      {history.length === 0 ? <div style={{ textAlign: 'center', color: G.textMuted, padding: '3rem' }}>{t.noHistory}</div>
        : history.map(h => (
          <div key={h.id} style={s.card}>
            <div style={s.row}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: G.textMuted }}>{h.date}</div>
                <div style={{ fontWeight: 500 }}>{t.totalAssets} : {h.total.toFixed(2)} €</div>
                <div style={{ color: G.gold, fontWeight: 700 }}>{t.zakatDue} : {h.zakat.toFixed(2)} €</div>
              </div>
              <button style={s.btn('danger')} onClick={() => setHistory(hs => hs.filter(x => x.id !== h.id))}>✕</button>
            </div>
          </div>
        ))}
    </div>
  )

  const TabStats = () => {
    const maxZ = Math.max(...history.map(h => h.zakat), 1)
    return (
      <div>
        <div style={{ ...s.card, ...s.row, justifyContent: 'space-around' }}>
          <div style={s.stat}><div style={s.statVal}>{history.reduce((sum, h) => sum + h.zakat, 0).toFixed(0)}€</div><div style={s.statLbl}>{t.totalCalculated}</div></div>
          <div style={s.stat}><div style={{ ...s.statVal, color: G.success }}>{totalDons.toFixed(0)}€</div><div style={s.statLbl}>{t.totalDonated}</div></div>
          <div style={s.stat}><div style={s.statVal}>{dons.length}</div><div style={s.statLbl}>{t.totalDons}</div></div>
        </div>
        {history.length > 0 && (
          <div style={s.card}>
            <div style={s.secTitle}>{t.yearlyView}</div>
            {history.map(h => (
              <div key={h.id} style={{ marginBottom: '0.75rem' }}>
                <div style={{ ...s.row, marginBottom: 4 }}><span style={{ fontSize: 12, color: G.textMuted, flex: 1 }}>{h.date}</span><span style={{ fontSize: 12, color: G.gold, fontWeight: 600 }}>{h.zakat.toFixed(0)} €</span></div>
                <div style={s.bar}><div style={s.fill((h.zakat / maxZ) * 100)} /></div>
              </div>
            ))}
          </div>
        )}
        {dons.length > 0 && (
          <div style={s.card}>
            <div style={s.secTitle}>{t.totalDons}</div>
            {[...new Set(dons.map(d => d.association))].map(assoc => {
              const tot = dons.filter(d => d.association === assoc).reduce((sum, d) => sum + parseFloat(d.amount || 0), 0)
              return <div key={assoc} style={s.donRow}><span>{assoc}</span><span style={{ color: G.success, fontWeight: 600 }}>{tot.toFixed(2)} €</span></div>
            })}
          </div>
        )}
      </div>
    )
  }

  const TabFitr = () => (
    <div>
      <div style={s.card}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: 40 }}>🌙</div>
          <div style={{ fontWeight: 700, fontSize: 18, margin: '0.5rem 0' }}>{t.fitr}</div>
          <div style={{ fontSize: 13, color: G.textMuted, lineHeight: 1.5 }}>{t.fitrDesc}</div>
        </div>
        <div style={{ ...s.row, marginBottom: '1rem' }}>
          <div style={{ flex: 1 }}><label style={s.label}>{t.fitrAmount} (€)</label><input style={s.input} type="number" value={fitrA} onChange={e => setFitrA(+e.target.value)} /></div>
          <div style={{ flex: 1 }}><label style={s.label}>{t.members}</label><input style={s.input} type="number" min="1" value={fitrN} onChange={e => setFitrN(+e.target.value)} /></div>
        </div>
        <div style={{ textAlign: 'center', background: G.bg3, borderRadius: 10, padding: '1.25rem' }}>
          <div style={s.label}>{t.fitrTotal}</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: G.gold }}>{(fitrA * fitrN).toFixed(2)} €</div>
        </div>
      </div>
    </div>
  )

  const TabAdvisor = () => (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <div style={{ fontSize: 40 }}>📖</div>
        <div style={{ fontWeight: 700, fontSize: 18, marginTop: '0.5rem' }}>{t.advisor}</div>
      </div>
      <div style={s.secTitle}>{t.questions}</div>
      {FAQ[lang].map((faq, i) => (
        <div key={i} style={s.faqItem}>
          <div style={s.faqQ} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
            <span>{faq.q}</span><span style={{ color: G.gold }}>{openFaq === i ? '−' : '+'}</span>
          </div>
          {openFaq === i && <div style={s.faqA}>{faq.a}</div>}
        </div>
      ))}
    </div>
  )

  const TABS = [TabCalc, TabDons, TabHistory, TabStats, TabFitr, TabAdvisor]
  const Active = TABS[tab]

  return (
    <div style={{ ...s.app, direction: isRTL ? 'rtl' : 'ltr' }}>
      <div style={s.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: 24 }}>☪</span>
          <span style={{ fontWeight: 700, fontSize: 18, color: G.gold }}>{t.appName}</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['fr', 'en', 'ar'].map(l => (
            <button key={l} style={{ ...s.btn(lang === l ? 'primary' : 'secondary'), padding: '0.3rem 0.7rem', fontSize: 12 }} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
      </div>
      <div style={s.tabs}>
        {t.tabs.map((label, i) => <button key={i} style={s.tab(tab === i)} onClick={() => setTab(i)}>{label}</button>)}
      </div>
      <div style={s.content}><Active /></div>
    </div>
  )
}
