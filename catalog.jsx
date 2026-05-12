/* catalog.jsx */
const { useState: cS, useMemo: cM } = React;

const PRODUCTS = [
  { name: "BPC-157", code: "VC-001", formula: "RUO reference material", mw: "$35-95", mass: "5 mg", price: 59, stock: 9, restricted: false, family: "Reference peptide", marketRange: "$35-95", image: "assets/vailchem-products/vailchem_bpc-157_5-mg_suggested-59.png", type: "peptide" },
  { name: "TB-500", code: "VC-002", formula: "RUO reference material", mw: "$40-110", mass: "5 mg", price: 69, stock: 16, restricted: false, family: "Reference peptide", marketRange: "$40-110", image: "assets/vailchem-products/vailchem_tb-500_5-mg_suggested-69.png", type: "peptide" },
  { name: "GHK-Cu", code: "VC-003", formula: "RUO reference material", mw: "$45-140", mass: "50 mg", price: 89, stock: 23, restricted: false, family: "Reference peptide", marketRange: "$45-140", image: "assets/vailchem-products/vailchem_ghk-cu_50-mg_suggested-89.png", type: "peptide" },
  { name: "Ipamorelin", code: "VC-004", formula: "RUO reference material", mw: "$40-120", mass: "5 mg", price: 69, stock: 30, restricted: true, family: "Secretagogue", marketRange: "$40-120", image: "assets/vailchem-products/vailchem_ipamorelin_5-mg_suggested-69.png", type: "peptide" },
  { name: "CJC-1295 No DAC", code: "VC-005", formula: "RUO reference material", mw: "$45-130", mass: "5 mg", price: 79, stock: 37, restricted: true, family: "Secretagogue", marketRange: "$45-130", image: "assets/vailchem-products/vailchem_cjc-1295-no-dac_5-mg_suggested-79.png", type: "peptide" },
  { name: "CJC-1295 DAC", code: "VC-006", formula: "RUO reference material", mw: "$45-100", mass: "2 mg", price: 59, stock: 44, restricted: true, family: "Secretagogue", marketRange: "$45-100", image: "assets/vailchem-products/vailchem_cjc-1295-dac_2-mg_suggested-59.png", type: "peptide" },
  { name: "CJC-1295 + Ipamorelin Blend", code: "VC-007", formula: "RUO reference material", mw: "$75-160", mass: "10 mg", price: 99, stock: 15, restricted: true, family: "Blend", marketRange: "$75-160", image: "assets/vailchem-products/vailchem_cjc-1295-plus-ipamorelin-blend_10-mg_suggested-99.png", type: "peptide" },
  { name: "Sermorelin", code: "VC-008", formula: "RUO reference material", mw: "$40-90", mass: "5 mg", price: 59, stock: 22, restricted: true, family: "Secretagogue", marketRange: "$40-90", image: "assets/vailchem-products/vailchem_sermorelin_5-mg_suggested-59.png", type: "peptide" },
  { name: "Sermorelin + Ipamorelin Blend", code: "VC-009", formula: "RUO reference material", mw: "$60-120", mass: "10 mg", price: 89, stock: 29, restricted: true, family: "Blend", marketRange: "$60-120", image: "assets/vailchem-products/vailchem_sermorelin-plus-ipamorelin-blend_10-mg_suggested-89.png", type: "peptide" },
  { name: "Semax", code: "VC-010", formula: "RUO reference material", mw: "$25-110", mass: "10 mg", price: 49, stock: 36, restricted: false, family: "Neuropeptide", marketRange: "$25-110", image: "assets/vailchem-products/vailchem_semax_10-mg_suggested-49.png", type: "peptide" },
  { name: "Selank", code: "VC-011", formula: "RUO reference material", mw: "$25-110", mass: "10 mg", price: 49, stock: 43, restricted: false, family: "Neuropeptide", marketRange: "$25-110", image: "assets/vailchem-products/vailchem_selank_10-mg_suggested-49.png", type: "peptide" },
  { name: "MOTS-c", code: "VC-012", formula: "RUO reference material", mw: "$50-140", mass: "10 mg", price: 79, stock: 14, restricted: false, family: "Metabolic peptide", marketRange: "$50-140", image: "assets/vailchem-products/vailchem_mots-c_10-mg_suggested-79.png", type: "peptide" },
  { name: "KPV", code: "VC-013", formula: "RUO reference material", mw: "$40-140", mass: "10 mg", price: 69, stock: 21, restricted: false, family: "Reference peptide", marketRange: "$40-140", image: "assets/vailchem-products/vailchem_kpv_10-mg_suggested-69.png", type: "peptide" },
  { name: "PT-141", code: "VC-014", formula: "RUO reference material", mw: "$40-120", mass: "10 mg", price: 59, stock: 28, restricted: false, family: "Research peptide", marketRange: "$40-120", image: "assets/vailchem-products/vailchem_pt-141_10-mg_suggested-59.png", type: "peptide" },
  { name: "Epitalon", code: "VC-015", formula: "RUO reference material", mw: "$25-100", mass: "10 mg", price: 49, stock: 35, restricted: false, family: "Research peptide", marketRange: "$25-100", image: "assets/vailchem-products/vailchem_epitalon_10-mg_suggested-49.png", type: "peptide" },
  { name: "DSIP", code: "VC-016", formula: "RUO reference material", mw: "$25-95", mass: "5 mg", price: 49, stock: 42, restricted: false, family: "Neuropeptide", marketRange: "$25-95", image: "assets/vailchem-products/vailchem_dsip_5-mg_suggested-49.png", type: "peptide" },
  { name: "IGF-1 LR3", code: "VC-017", formula: "RUO reference material", mw: "$55-180", mass: "1 mg", price: 99, stock: 13, restricted: true, family: "Growth factor", marketRange: "$55-180", image: "assets/vailchem-products/vailchem_igf-1-lr3_1-mg_suggested-99.png", type: "peptide" },
  { name: "Tesamorelin", code: "VC-018", formula: "RUO reference material", mw: "$35-140", mass: "5 mg", price: 69, stock: 20, restricted: true, family: "Secretagogue", marketRange: "$35-140", image: "assets/vailchem-products/vailchem_tesamorelin_5-mg_suggested-69.png", type: "peptide" },
  { name: "Thymosin Alpha-1", code: "VC-019", formula: "RUO reference material", mw: "$60-170", mass: "10 mg", price: 99, stock: 27, restricted: false, family: "Research peptide", marketRange: "$60-170", image: "assets/vailchem-products/vailchem_thymosin-alpha-1_10-mg_suggested-99.png", type: "peptide" },
  { name: "LL-37", code: "VC-020", formula: "RUO reference material", mw: "$60-120", mass: "5 mg", price: 79, stock: 34, restricted: false, family: "Reference peptide", marketRange: "$60-120", image: "assets/vailchem-products/vailchem_ll-37_5-mg_suggested-79.png", type: "peptide" },
  { name: "PEG-MGF", code: "VC-021", formula: "RUO reference material", mw: "$45-90", mass: "2 mg", price: 59, stock: 41, restricted: false, family: "Growth factor", marketRange: "$45-90", image: "assets/vailchem-products/vailchem_peg-mgf_2-mg_suggested-59.png", type: "peptide" },
  { name: "GHRP-2", code: "VC-022", formula: "RUO reference material", mw: "$20-60", mass: "5 mg", price: 39, stock: 12, restricted: true, family: "Secretagogue", marketRange: "$20-60", image: "assets/vailchem-products/vailchem_ghrp-2_5-mg_suggested-39.png", type: "peptide" },
  { name: "GHRP-6", code: "VC-023", formula: "RUO reference material", mw: "$20-60", mass: "5 mg", price: 39, stock: 19, restricted: true, family: "Secretagogue", marketRange: "$20-60", image: "assets/vailchem-products/vailchem_ghrp-6_5-mg_suggested-39.png", type: "peptide" },
  { name: "Hexarelin", code: "VC-024", formula: "RUO reference material", mw: "$20-50", mass: "2 mg", price: 35, stock: 26, restricted: true, family: "Secretagogue", marketRange: "$20-50", image: "assets/vailchem-products/vailchem_hexarelin_2-mg_suggested-35.png", type: "peptide" },
  { name: "AOD-9604", code: "VC-025", formula: "RUO reference material", mw: "$45-80", mass: "5 mg", price: 59, stock: 33, restricted: false, family: "Reference peptide", marketRange: "$45-80", image: "assets/vailchem-products/vailchem_aod-9604_5-mg_suggested-59.png", type: "peptide" },
  { name: "Kisspeptin-10", code: "VC-026", formula: "RUO reference material", mw: "$80-140", mass: "10 mg", price: 109, stock: 40, restricted: false, family: "Neuropeptide", marketRange: "$80-140", image: "assets/vailchem-products/vailchem_kisspeptin-10_10-mg_suggested-109.png", type: "peptide" },
  { name: "Follistatin-344", code: "VC-027", formula: "RUO reference material", mw: "$120-180", mass: "1 mg", price: 149, stock: 11, restricted: true, family: "Growth factor", marketRange: "$120-180", image: "assets/vailchem-products/vailchem_follistatin-344_1-mg_suggested-149.png", type: "peptide" },
  { name: "IGF-1 DES", code: "VC-028", formula: "RUO reference material", mw: "$50-100", mass: "1 mg", price: 69, stock: 18, restricted: true, family: "Growth factor", marketRange: "$50-100", image: "assets/vailchem-products/vailchem_igf-1-des_1-mg_suggested-69.png", type: "peptide" },
  { name: "Melanotan II", code: "VC-029", formula: "RUO reference material", mw: "$35-90", mass: "10 mg", price: 59, stock: 25, restricted: true, family: "Metabolic peptide", marketRange: "$35-90", image: "assets/vailchem-products/vailchem_melanotan-ii_10-mg_suggested-59.png", type: "peptide" },
  { name: "NAD+", code: "VC-030", formula: "RUO reference material", mw: "$45-120", mass: "100 mg-500 mg", price: 79, stock: 32, restricted: false, family: "Metabolic peptide", marketRange: "$45-120", image: "assets/vailchem-products/vailchem_nadplus_100-mg-500-mg_suggested-79.png", type: "peptide" },
  { name: "Glow Stack", code: "VC-031", formula: "Curated RUO stack", mw: "$110-305", mass: "GHK-Cu 50 mg + TB-500 10 mg + BPC-157 10 mg", price: 169, stock: 11, restricted: true, family: "Popular stack", marketRange: "$110-305", image: "assets/vailchem-products/vailchem_glow-stack_suggested-169.png", type: "stack" },
  { name: "Wolverine Stack", code: "VC-032", formula: "Curated RUO stack", mw: "$55-150", mass: "BPC-157 10 mg + TB-500 10 mg", price: 99, stock: 12, restricted: true, family: "Popular stack", marketRange: "$55-150", image: "assets/vailchem-products/vailchem_wolverine-stack_suggested-99.png", type: "stack" },
  { name: "Neuro Stack", code: "VC-033", formula: "Curated RUO stack", mw: "$35-90", mass: "Semax 10 mg + Selank 10 mg", price: 69, stock: 13, restricted: true, family: "Popular stack", marketRange: "$35-90", image: "assets/vailchem-products/vailchem_neuro-stack_suggested-69.png", type: "stack" },
  { name: "Longevity Stack", code: "VC-034", formula: "Curated RUO stack", mw: "$120-250", mass: "MOTS-c 10 mg + Epitalon 10 mg + NAD+", price: 179, stock: 14, restricted: true, family: "Popular stack", marketRange: "$120-250", image: "assets/vailchem-products/vailchem_longevity-stack_suggested-179.png", type: "stack" },
  { name: "Recovery Stack", code: "VC-035", formula: "Curated RUO stack", mw: "$90-180", mass: "BPC-157 + TB-500 + KPV", price: 129, stock: 15, restricted: true, family: "Popular stack", marketRange: "$90-180", image: "assets/vailchem-products/vailchem_recovery-stack_suggested-129.png", type: "stack" },
];

function ProductVisual({ product, small = false }) {
  if (!product.image) {
    return <VialMock label={product.name} code={product.code} mass={product.mass}/>;
  }

  return (
    <div className={'product-shot' + (small ? ' product-shot-sm' : '') + (product.imageWide ? ' product-shot-wide' : '')}>
      <img src={product.image} alt={`${product.name} vial`} loading="lazy"/>
    </div>
  );
}

function Filter({ title, children }) {
  return (
    <div style={{paddingBottom:20,marginBottom:20,borderBottom:'1px solid var(--line)'}}>
      <div className="label">{title}</div>
      {children}
    </div>
  );
}

function Check({ checked, onChange, label, count }) {
  return (
    <label style={{display:'flex',alignItems:'center',gap:8,padding:'5px 0',cursor:'pointer',fontSize:13}}>
      <span onClick={onChange} style={{width:14,height:14,border:'1px solid '+(checked?'var(--fg)':'var(--line-strong)'),background:checked?'var(--fg)':'transparent',borderRadius:2,display:'grid',placeItems:'center',color:'var(--bg)',transition:'all 100ms'}}>
        {checked && <Icon.check width="10" height="10"/>}
      </span>
      <span style={{flex:1}}>{label}</span>
      {count !== undefined && <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-subtle)'}}>{count}</span>}
    </label>
  );
}

function CatalogApp() {
  const [q, setQ] = cS('');
  const [families, setFamilies] = cS({});
  const [showRestricted, setShowRestricted] = cS(true);
  const [inStock, setInStock] = cS(false);
  const [view, setView] = cS('grid');
  const [sort, setSort] = cS('Newest');

  const allFamilies = cM(() => [...new Set(PRODUCTS.map(p=>p.family))], []);
  const filtered = cM(() => PRODUCTS.filter(p => {
    if (q && !(p.name.toLowerCase().includes(q.toLowerCase()) || p.code.toLowerCase().includes(q.toLowerCase()) || p.formula.toLowerCase().includes(q.toLowerCase()) || p.family.toLowerCase().includes(q.toLowerCase()))) return false;
    const anyFamily = Object.values(families).some(Boolean);
    if (anyFamily && !families[p.family]) return false;
    if (!showRestricted && p.restricted) return false;
    if (inStock && p.stock === 0) return false;
    return true;
  }), [q, families, showRestricted, inStock]);

  return (
    <div>
      <Nav active="catalog"/>
      {/* Header strip */}
      <div className="catalog-hero">
        <div className="container">
          <div className="eyebrow" style={{marginBottom:8}}>· Catalog</div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:24,flexWrap:'wrap'}}>
            <div>
              <h2 style={{fontSize:36,marginBottom:8}}>Research materials</h2>
              <p style={{fontSize:14,color:'var(--fg-muted)'}}>{filtered.length} of {PRODUCTS.length} products · all research use only · batch-traceable</p>
              <div className="trust-strip" aria-label="Catalog assurances">
                <span className="trust-chip"><span className="badge-dot"></span>COA-linked lots</span>
                <span className="trust-chip"><span className="badge-dot"></span>Cold-chain packaging</span>
                <span className="trust-chip"><span className="badge-dot"></span>RUO documentation</span>
                <span className="trust-chip"><span className="badge-dot"></span>Verified dispatch</span>
              </div>
            </div>
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <div style={{position:'relative',width:360}}>
                <span style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--fg-muted)'}}><Icon.search/></span>
                <input className="input mono" placeholder="Search product, sequence, formula, lot…" value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:36}}/>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container catalog-shell">
        {/* Sidebar */}
        <aside style={{position:'sticky',top:80,alignSelf:'start',maxHeight:'calc(100vh - 100px)',overflowY:'auto'}}>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:16}}>
            <Icon.filter/>
            <span className="eyebrow">Filters</span>
          </div>
          <Filter title="Family">
            {allFamilies.map(f => (
              <Check key={f} checked={!!families[f]} onChange={()=>setFamilies(s=>({...s,[f]:!s[f]}))} label={f} count={PRODUCTS.filter(p=>p.family===f).length}/>
            ))}
          </Filter>
          <Filter title="Documentation">
            <Check checked={true} label="COA available" count={PRODUCTS.length}/>
            <Check checked={true} label="SDS available" count={PRODUCTS.length}/>
            <Check checked={true} label="Lot traceability" count={PRODUCTS.length}/>
          </Filter>
          <Filter title="Access">
            <Check checked={showRestricted} onChange={()=>setShowRestricted(!showRestricted)} label="Show restricted" count={PRODUCTS.filter(p=>p.restricted).length}/>
            <Check checked={inStock} onChange={()=>setInStock(!inStock)} label="In stock only" count={PRODUCTS.filter(p=>p.stock>0).length}/>
          </Filter>
          <Filter title="Mass">
            <Check checked={false} label="< 10 mg"/>
            <Check checked={false} label="10–25 mg"/>
            <Check checked={false} label="> 25 mg"/>
          </Filter>
        </aside>

        {/* Results */}
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20,paddingBottom:16,borderBottom:'1px solid var(--line)'}}>
            <div style={{display:'flex',gap:8}}>
              {['grid','list'].map(v => (
                <button key={v} onClick={()=>setView(v)} className="btn btn-ghost btn-sm" style={{borderColor:view===v?'var(--fg)':'var(--line)',color:'var(--fg)'}}>{v.toUpperCase()}</button>
              ))}
            </div>
            <select className="input mono" style={{width:'auto',padding:'6px 10px',fontSize:12}} value={sort} onChange={e=>setSort(e.target.value)}>
              <option>Newest</option><option>Price ↑</option><option>Price ↓</option><option>Mass</option>
            </select>
          </div>

          {view === 'grid' ? (
            <div className="catalog-grid">
              {filtered.map((p, i) => (
                <Reveal key={p.code} delay={i*30}>
                  <a href="product.html" className="card card-hover product-card">
                    <div style={{display:'flex',gap:5,marginBottom:10,flexWrap:'wrap'}}>
                      <span className="badge badge-ruo">RESEARCH USE</span>
                      <span className="badge badge-coa">COA</span>
                      {p.restricted && <span className="badge badge-restricted">RESTRICTED</span>}
                    </div>
                    <div className="product-media"><ProductVisual product={p}/></div>
                    <div className="product-title-row">
                      <h4 style={{fontSize:14}}>{p.name}</h4>
                      <span style={{fontFamily:'var(--font-mono)',fontSize:13,fontWeight:500}}>${p.price}</span>
                    </div>
                    <div className="product-code-line">{p.code} · {p.mass} · {p.marketRange || p.mw}</div>
                    <div className="card-action">
                      <span style={{color:p.stock>0?'var(--ok)':'var(--fg-muted)'}}>· {p.stock>0?`${p.stock} IN STOCK`:'BACKORDER'}</span>
                      <span>VIEW LOT →</span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          ) : (
            <div style={{border:'1px solid var(--line)',borderRadius:'var(--r-md)',background:'var(--bg-elevated)',overflow:'hidden'}}>
              <div style={{display:'grid',gridTemplateColumns:'56px 1.4fr 1.6fr 100px 110px 100px 100px',padding:'10px 16px',borderBottom:'1px solid var(--line)',fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'0.08em',textTransform:'uppercase',color:'var(--fg-muted)'}}>
                <div></div><div>Material</div><div>Documentation · Range</div><div>Mass</div><div>Stock</div><div>Price</div><div></div>
              </div>
              {filtered.map((p, i) => (
                <a key={p.code} href="product.html" style={{display:'grid',gridTemplateColumns:'56px 1.4fr 1.6fr 100px 110px 100px 100px',padding:'14px 16px',borderBottom:i<filtered.length-1?'1px solid var(--line)':'none',alignItems:'center',color:'var(--fg)',transition:'background 100ms'}}
                  onMouseEnter={e=>e.currentTarget.style.background='var(--bg-sunken)'}
                  onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                  <div style={{width:42,height:54}}><ProductVisual product={p} small/></div>
                  <div>
                    <div style={{fontSize:14,fontWeight:500,marginBottom:3}}>{p.name}</div>
                    <div style={{display:'flex',gap:4}}>
                      <span className="badge badge-ruo">RESEARCH USE</span>
                      {p.restricted && <span className="badge badge-restricted">R</span>}
                    </div>
                  </div>
                  <div className="mono" style={{fontSize:11,color:'var(--fg-muted)'}}>{p.code} · {p.formula}<br/>{p.marketRange || p.mw} market range</div>
                  <div className="mono" style={{fontSize:12}}>{p.mass}</div>
                  <div className="mono" style={{fontSize:11,color:p.stock>0?'var(--ok)':'var(--fg-muted)'}}>{p.stock>0?`${p.stock} units`:'Backorder'}</div>
                  <div className="mono" style={{fontSize:13,fontWeight:500}}>${p.price}.00</div>
                  <div style={{textAlign:'right',color:'var(--fg-muted)'}}><Icon.arrow/></div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer/>
      <ThemeTweaks/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<CatalogApp/>);
