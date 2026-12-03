// New independent pre-test activities. No private learner data in this file.
const mc=(p,o,k,why)=>({type:'mc',p,o,k,why});
const n=(p,a,u,why,sf)=>({type:'num',p,a,u,why,sf});
const w=(p,why,criteria)=>({type:'written',p,why,criteria});
export const blocks=[
{title:'Ions and dissociation',mods:[0],base:1,why:'A short independent check will confirm you can use charges and ion coefficients without relying on answer choices.',steps:['Write the neutral salt formula.','Count each ion using its coefficient.','Check total charge and units.'],qs:[
n('A 0.240 mol/L AlCl₃ solution dissociates completely. Write the dissociation in your working, then calculate total ion concentration. Give 3 significant figures.','0.960','mol/L','AlCl₃ → Al³⁺ + 3Cl⁻. Four ions per formula unit; 4 × 0.240 = 0.960 mol/L.',3),
w('Write the dissociation of Na₂SO₄(s) in water, including charges and states.','Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq).',['Correct sodium coefficient and charge','Correct sulfate ion','Correct states']),
mc('Which carries charge through an aqueous MgCl₂ solution?',['Mobile Mg²⁺ and Cl⁻','Electrons released by Mg²⁺','Neutral MgCl₂ particles','Only water'],0,'Mobile charged ions conduct.'),
n('Find [Cl⁻] in 0.125 mol/L MgCl₂. 3 significant figures.','0.250','mol/L','2 × 0.125 = 0.250 mol/L.',3),
w('Explain why molten NaCl conducts, while solid NaCl does not.','Molten ions can move; solid ions are held in the lattice.',['Solid ions fixed','Molten ions mobile','Movement transports charge'])]},
{title:'Write ionic equations independently',mods:[1],base:5,why:'Recognizing a correct equation is a strength; writing it from scratch earns marks that recognition alone cannot.',steps:['Predict neutral product formulas.','Use solubility rules to assign states.','Balance coefficients, not subscripts.','Split aqueous strong electrolytes and cancel spectators.','Check atoms and charge.'],media:'precip',qs:[
w('Mix aqueous BaCl₂ and Na₂SO₄. Write a balanced molecular equation, with all states.','BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq).',['Correct formulas','Balanced coefficients','BaSO₄ solid and other salts aqueous']),
w('For aqueous AgNO₃ and KBr, write the complete ionic equation.','Ag⁺(aq)+NO₃⁻(aq)+K⁺(aq)+Br⁻(aq) → AgBr(s)+K⁺(aq)+NO₃⁻(aq).',['All ions and charges','AgBr intact as solid','Spectators on both sides']),
w('Mix aqueous Pb(NO₃)₂ and NaCl. Write the net ionic equation and verify net charge.','Pb²⁺(aq)+2Cl⁻(aq) → PbCl₂(s); net charge zero on both sides.',['Correct lead charge','Two chlorides','Solid and charge balance']),
mc('In the reaction of CaCl₂ with Na₂CO₃, which are spectators?',['Ca²⁺ and CO₃²⁻','Na⁺ and Cl⁻','Ca²⁺ and Na⁺','Cl⁻ and CO₃²⁻'],1,'Na⁺ and Cl⁻ remain aqueous; CaCO₃ precipitates.'),
w('A student writes Al(NO₃)₃ + NaOH → AlOH₃ + NaNO₃. Rewrite the balanced molecular equation for limited hydroxide, with states.','Al(NO₃)₃(aq)+3NaOH(aq) → Al(OH)₃(s)+3NaNO₃(aq).',['Correct hydroxide formula','Coefficients 1:3:1:3','Correct states'])]},
{title:'Selective precipitation',mods:[2],base:3,why:'Check which ions actually form a solid and which stay dissolved.',steps:['List ions in the mixture.','Check solubility of each possible product.','Identify which solid forms and how to separate it.'],media:'precip',qs:[
mc('A mixture contains Ag⁺ and K⁺. Which reagent selectively removes Ag⁺?',['KNO₃','NaCl','NaNO₃','Water'],1,'AgCl is insoluble; potassium salts remain soluble.'),
w('A mixture contains Ba²⁺ and Na⁺. Add aqueous K₂SO₄. Name the precipitate, net ionic equation and how to remove it.','BaSO₄(s); Ba²⁺+SO₄²⁻→BaSO₄(s); filter.',['Correct solid','Balanced net ionic','Filtration']),
mc('Two clear solutions produce a cloudy solid. What does this directly establish?',['The solid identity is certain','A precipitate formed','All ions reacted','No chemical change'],1,'Cloudiness shows solid formation, not its identity.'),
mc('Which pair remains aqueous under typical classroom solubility rules?',['Ag⁺ and Br⁻','Ba²⁺ and SO₄²⁻','K⁺ and NO₃⁻','Ca²⁺ and CO₃²⁻'],2,'Potassium nitrate is soluble.'),
w('Why should a net ionic equation omit nitrate in a typical AgNO₃ precipitation?','NO₃⁻ remains aqueous and unchanged on both sides.',['Identifies nitrate as spectator','Explains unchanged aqueous ion'])]},
{title:'Solubility and crystallization',mods:[3],base:2,why:'Confirm graph interpretation and strengthen the difference between equilibrium and dissolving rate.',steps:['Read the units: grams solute per 100 g water.','Scale to actual water mass.','Subtract capacity from dissolved mass if cooling.'],media:'crystal',qs:[
n('A salt has solubility 90 g/100 g water at 70°C and 35 g/100 g water at 25°C. Cool a saturated solution containing 150 g water. How many grams crystallize?','82.5','g','(90−35)×1.5=82.5 g.'),
mc('At fixed temperature, which increases equilibrium solubility of CO₂?',['Crushing ice','Stirring','Increasing CO₂ partial pressure','Decreasing CO₂ partial pressure'],2,'Higher gas partial pressure increases equilibrium dissolved CO₂.'),
w('A clear solution contains more dissolved salt than the equilibrium limit. Explain what happens when a seed crystal is added.','Supersaturated; seed provides nucleation site; excess crystallizes.',['Names supersaturation','Explains nucleation','Excess crystallizes']),
mc('Grinding a soluble solid usually changes which property?',['Equilibrium capacity','Dissolving rate','Formula','Solvent mass'],1,'Greater surface area increases rate, not equilibrium capacity.'),
n('At 40°C the capacity is 64 g/100 g water. How much dissolves in 175 g water at equilibrium?','112','g','64×1.75=112 g.')]},
{title:'Percent concentration and laboratory preparation',mods:[4],base:4,why:'Use the correct denominator and prepare the final solution volume accurately.',steps:['Identify which percent definition applies.','Use final solution mass or volume.','Keep units consistent.','Check rounding and final volume.'],media:'flask',qs:[
n('Combine 22.5 g solute with 127.5 g water. Calculate % m/m to 3 significant figures.','15.0','%','22.5/(22.5+127.5)×100=15.0%.',3),
n('How many grams solute are needed for 350.0 mL of 2.40% m/v solution? 3 significant figures.','8.40','g','2.40 g per 100 mL × 350.0 mL=8.40 g.',3),
w('Prepare 250.0 mL of 3.20% m/v NaCl solution. State mass and the correct sequence using a volumetric flask.','Weigh 8.00 g, dissolve in less water, quantitatively transfer, fill to mark and mix.',['Correct mass','Dissolve in less water and transfer','Fill to final volume and mix']),
n('Calculate mL ethanol in 180.0 mL of 35.0% v/v solution. 3 significant figures.','63.0','mL','0.350×180.0=63.0 mL.',3),
mc('Which quantity is the denominator for % m/m?',['Solvent mass','Solute mass','Total solution mass','Water volume'],2,'Total mass of the solution.') ]},
{title:'Molarity, dilution and mixing',mods:[5],base:3,why:'Build on correct formula use by checking conversions and distinguishing mixing from dilution.',steps:['Convert mL to L for C=n/V.','Calculate solute moles.','Choose dilution or mixing equation.','Round only at the end.'],media:'flask',qs:[
n('Calculate C for 0.0735 mol in 350.0 mL. Show conversion and give 3 significant figures.','0.210','mol/L','350.0 mL=0.3500 L; 0.0735/0.3500=0.210 mol/L.',3),
n('Dilute 25.00 mL of 0.8000 M stock to 200.0 mL. Give 4 significant figures.','0.1000','mol/L','C₂=0.8000×25.00/200.0=0.1000 M.',4),
n('Mix 50.0 mL of 0.400 M and 150.0 mL of 0.200 M NaCl. 3 significant figures.','0.250','mol/L','(0.0200+0.0300)/0.2000=0.250 mol/L.',3),
n('Find mass NaCl to prepare 0.2500 L of 0.150 M solution; M=58.44 g/mol. 3 significant figures.','2.19','g','0.2500×0.150×58.44=2.1915→2.19 g.',3),
w('Why can mixing two salt solutions lower concentration even when more solute is added?','Concentration is total moles divided by total volume; a more dilute solution can lower the weighted average.',['Both moles and volume change','Weighted average / ratio'])]},
{title:'Stoichiometry and remaining ions',mods:[6,7],base:5,why:'Use the balanced mole ratio before choosing the limiting reactant. Then calculate product and remaining ions.',steps:['Write balanced net ionic equation.','Calculate available moles from CV.','Divide by each coefficient.','Use smaller extent for product.','Subtract consumption and divide by total volume for excess concentration.'],media:'precip',qs:[
mc('For 2A+B→C, 0.0100 mol A and 0.00700 mol B are present. Which limits?',['B, fewer moles','A, 0.00500 mol extent','Neither','C'],1,'A gives extent 0.00500 versus B 0.00700.'),
n('Mix 40.0 mL 0.200 M Pb(NO₃)₂ and 50.0 mL 0.200 M KI. Calculate mass PbI₂ (461.0 g/mol). 3 significant figures.','2.31','g','Pb=0.00800 mol, I=0.0100 mol; I limits extent to 0.00500 mol. Mass=2.305→2.31 g.',3),
n('In the previous mixture, calculate remaining [Pb²⁺]. Total volume 90.0 mL. 3 significant figures.','0.0333','mol/L','(0.00800−0.00500)/0.0900=0.0333 M.',3),
n('25.0 mL 0.300 M AgNO₃ reacts with excess NaCl. Mass AgCl, M=143.32 g/mol; 3 significant figures.','1.07','g','0.0250×0.300×143.32=1.0749→1.07 g.',3),
w('Explain why choosing the reactant with fewer raw moles can be incorrect. Give a numerical counterexample.','Use n/coefficient; e.g. A+2B, 0.004 A and 0.006 B, B limits at 0.003.',['Explains coefficient normalization','Valid numerical example','Identifies limiting reagent'])]},
{title:'Precision and checking written work',mods:[8,12],base:3,why:'Keep your correct reasoning and eliminate errors that quietly cost marks.',steps:['Check formula and physical states.','Show units throughout.','Keep full calculator precision.','Round to the requested significant figures.'],qs:[
n('0.00650 mol AgCl has molar mass 143.32 g/mol. Report mass to 3 significant figures.','0.932','g','0.00650×143.32=0.93158→0.932 g.',3),
w('A student calculates 0.0400 mol/200.0 mL = 0.200 mol/L. Correct the displayed setup and explain why the final value can still be right.','Convert 200.0 mL to 0.2000 L; 0.0400 mol/0.2000 L=0.200 mol/L.',['Correct conversion','Correct substitution and result','Explains original displayed units']),
w('A precipitate has actual measured yield 106%. Give two specific reasons and explain the theoretical limit.','Wet solid and retained soluble salts can add mass; pure product cannot exceed theoretical amount from limiting reactant.',['Two specific causes','Extra measured mass not pure product','Theoretical limit']),
mc('Which value has exactly three significant figures?',['0.040','0.0400','0.04000','0.04'],1,'Leading zeros do not count; 4 and two trailing zeros count.'),
n('Actual dry mass 1.75 g; theoretical mass 2.20 g. Percent yield to 3 significant figures.','79.5','%','1.75/2.20×100=79.545…→79.5%.',3)]},
{title:'Acids, pH and neutralization',mods:[9,10,11],base:3,why:'The newer material also appears on the test. Confirm logarithms and acid–base mole ratios without titration procedures.',steps:['Distinguish acid strength from concentration.','Use negative base-10 log for pH.','Balance the acid-base reaction.','Check pH decimal places or calculation units.'],qs:[
mc('A dilute strong acid and concentrated weak acid differ in which two properties?',['Strength is extent of ionization; concentration is amount per volume','Strength equals concentration','Weak means neutral','Strong means pH always zero'],0,'Strength and concentration are distinct.'),
n('Find pH for [H₃O⁺]=3.0×10⁻³ mol/L; two decimal places.','2.52','pH','−log₁₀(0.0030)=2.5228→2.52.'),
n('How many moles HCl neutralize 0.0320 mol Ca(OH)₂? 3 significant figures.','0.0640','mol','2 HCl per Ca(OH)₂; 2×0.0320=0.0640 mol.',3),
w('Write balanced molecular and net ionic equations for HNO₃(aq) with KOH(aq).','HNO₃(aq)+KOH(aq)→KNO₃(aq)+H₂O(l); H⁺(aq)+OH⁻(aq)→H₂O(l).',['Balanced molecular equation','Correct states','Correct net ionic']),
n('At 25°C pOH is 4.25. Find pH to two decimal places.','9.75','pH','14.00−4.25=9.75.')] }
];
export const candy=[{name:'Kit Kat',photo:'https://product-images.metro.ca/images/h26/h97/17200089464862.jpg'},{name:'Mr. Big',photo:'https://product-images.metro.ca/images/h66/h06/16354073772062.jpg'}];
