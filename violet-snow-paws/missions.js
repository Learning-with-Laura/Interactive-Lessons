// Each mission contains a worked example, four independent practice questions,
// and exactly one collectible puppy. All examples differ from the questions.
const Q=(prompt,answer,unit,hint,why,opts=null,visual=null)=>({prompt,answer,unit,hint,why,opts,visual});
const M=(title,icon,story,formula,example,steps,breed,description,qs,visual=null)=>({title,icon,story,formula,example,steps,breed,description,qs,visual});
const MISSIONS=[
M("Snow Day Number Lab","❄️","The rescue needs accurate supply counts. Check your number skills before the snow arrives.","BEDMAS • powers • percent = decimal × whole","Evaluate 3² + 4(7 − 2).",["Work inside brackets: 7 − 2 = 5.","Evaluate the exponent: 3² = 9.","Multiply first: 4 × 5 = 20.","Add: 9 + 20 = 29."],"Golden Retriever","This fluffy golden pup loves carrying toys and making new friends. Golden Retrievers are generally eager, friendly, and playful. This one has a snowy nose and a very waggy tail.",[
Q("The shelter has 6 bags of 12 treats and 4 bags of 8. Evaluate 6 × 12 + 4 × 8.",104,"treats","Multiply each pair before adding.","72 + 32 = 104 treats."),
Q("Evaluate 5² − 3(8 − 4).",13,"","Do brackets, then powers and multiplication, then subtraction.","25 − 3(4) = 25 − 12 = 13."),
Q("A winter coat costs $80. It is 15% off. What is the sale price?",68,"$","Find 15% of 80 and subtract it from 80.","0.15 × 80 = 12; 80 − 12 = $68."),
Q("Which is 4,250,000 in scientific notation?","4.25 × 10⁶","","Move the decimal until there is one non-zero digit before it.","The decimal moves six places: 4.25 × 10⁶.",["4.25 × 10⁵","4.25 × 10⁶","42.5 × 10⁶","0.425 × 10⁶"])
]),
M("Ice Castle Algebra","🧊","Unlock the ice castle gate by finding the missing number.","Do the same operation to both sides.","Solve 3x + 7 = 25.",["Subtract 7 from both sides: 3x = 18.","Divide both sides by 3: x = 6.","Check: 3(6) + 7 = 25."],"Pembroke Welsh Corgi","A small, cheerful pup with huge ears, short legs, and a big personality. Corgis were bred for herding and are often clever and energetic. This one trots through the snow like a tiny adventurer.",[
Q("Solve 5x − 9 = 31.",8,"","Add 9 to each side, then divide by 5.","5x = 40, so x = 8."),
Q("Solve 4(x + 3) = 36.",6,"","Divide both sides by 4 first.","x + 3 = 9; x = 6."),
Q("Solve 7x + 4 = 3x + 28.",6,"","Collect x terms on one side and constants on the other.","4x = 24, so x = 6."),
Q("Rearrange A = lw to make w the subject.","w = A ÷ l","","What operation undoes multiplying by l?","Divide both sides by l, assuming l ≠ 0.",["w = Al","w = A − l","w = A ÷ l","w = l ÷ A"])
]),
M("Puppy Shop Word Problems","🛷","Make an order for the rescue and translate the real-world clues into equations.","Total = fixed amount + rate × quantity","A groomer charges $18 once plus $12 per dog. The total is $54. How many dogs?",["Let x = number of dogs.","Write 18 + 12x = 54.","Subtract 18: 12x = 36.","Divide by 12: x = 3 dogs."],"Beagle","Those floppy ears and big brown eyes belong to a little scent detective! Beagles often enjoy following exciting smells and exploring. This pup is sniffing for a hidden snowflake-shaped biscuit.",[
Q("Three consecutive whole numbers add to 72. What is the smallest?",23,"","Let the numbers be x, x + 1, x + 2.","3x + 3 = 72; 3x = 69; x = 23."),
Q("A grooming visit costs $22 once and $16 for each dog. What is the total for two dogs?",54,"$","Charge the appointment fee only once.","22 + 16(2) = $54."),
Q("A rectangle is 4 cm longer than it is wide. Its perimeter is 36 cm. Find its width.",7,"cm","Write 2w + 2(w + 4) = 36.","4w + 8 = 36; 4w = 28; w = 7 cm."),
Q("The rescue paid $96 for one $24 delivery fee and identical $9 blankets. How many blankets?",8,"blankets","Remove the delivery fee before dividing.","(96 − 24) ÷ 9 = 8.")
]),
M("Snowflake Patterns","🌨️","Decide which tracks across the snow grow at a constant rate.","Constant first differences (with equal x-steps) = linear","x: 0, 1, 2, 3. y: 5, 8, 11, 14.",["Check that x increases by 1 each time.","Subtract consecutive y-values: +3, +3, +3.","The rate is constant, so the relationship is linear.","At x = 0, y = 5. This is partial variation."],"Siberian Husky","A blue-eyed explorer with a dense coat and a curious expression. Huskies are often energetic and vocal and were bred to pull sleds. This little pup looks ready to race the snowflakes.",[
Q("x: 0, 1, 2, 3; y: 4, 10, 16, 22. Find the rate of change.",6,"","What is the difference between each pair of y-values?","Each y-value increases by 6 for every +1 in x."),
Q("x: 0, 1, 2, 3; y: 2, 4, 8, 16. Classify the relationship.","Non-linear","","Compare the first differences.","+2, +4, +8 are not constant.",["Linear","Non-linear"]),
Q("Which equation models direct variation?","y = 7x","","Direct variation passes through (0, 0).","The initial value is 0 only for y = 7x.",["y = 7x + 2","y = 7x","y = 7","y = x²"]),
Q("x: 0, 2, 4, 6; y: 10, 16, 22, 28. Find y when x = 10.",40,"","Each change of 2 in x adds 6 in y.","Rate = 6 ÷ 2 = 3; y = 3(10) + 10 = 40.")
]),
M("Ski Hill Slopes","⛷️","Measure how steep the snowy hills are.","m = rise ÷ run = (y₂ − y₁) ÷ (x₂ − x₁)","Find the slope between (−1, 2) and (3, 10).",["Rise = 10 − 2 = 8.","Run = 3 − (−1) = 4.","Slope = 8 ÷ 4 = 2."],"Yorkie Mix","A little chocolate-brown Yorkie mix with soft, shaggy fur, caramel highlights, and bright, curious eyes. Yorkshire Terrier mixes can have a lively, affectionate, adventurous personality. This tiny pup loves snuggling in a warm scarf and exploring snowy paths. What name suits this little bundle of courage?",[
Q("Find the slope between (2, 3) and (6, 11).",2,"","Subtract y-values and x-values in the same order.","(11 − 3) ÷ (6 − 2) = 8 ÷ 4 = 2.",null,{type:"graph",points:[[2,3],[6,11]]}),
Q("Find the slope between (−2, 5) and (4, −1).",-1,"","The rise is −1 − 5; the run is 4 − (−2).","−6 ÷ 6 = −1.",null,{type:"graph",points:[[-2,5],[4,-1]]}),
Q("What is the slope of a line through (3, 1) and (3, 7)?","Undefined","","The change in x is zero.","Division by zero is undefined, so a vertical line has undefined slope.",["0","1","6","Undefined"],{type:"graph",points:[[3,1],[3,7]]}),
Q("A line has slope −3/4. What is its rise when the run is 8?",-6,"","Multiply slope by run.","Rise = (−3/4) × 8 = −6.")
],{type:"graph",points:[[-1,2],[3,10]]}),
M("Graph the Winter Trail","🗺️","Plot paths on the snowy trail map and find their intercepts.","y = mx + b • m = slope • b = y-intercept","Graph 2x + y = 6.",["Isolate y: y = −2x + 6.","Plot the y-intercept (0, 6).","Move down 2 and right 1 to plot (1, 4).","Connect the points with a straight line."],"Border Collie","With a bright black-and-white coat and an attentive face, this pup is watching every snowball. Border Collies are known for being quick learners and enjoying mental challenges.",[
Q("For y = 3x − 4, what is the y-intercept?",-4,"","Read the constant b.","The equation is in y = mx + b form, so b = −4."),
Q("Rearrange 6x + 2y = 14 into slope-intercept form.","y = −3x + 7","","Subtract 6x and divide every term by 2.","2y = −6x + 14; y = −3x + 7.",["y = 3x + 7","y = −3x + 7","y = −6x + 14","y = 3x − 7"]),
Q("Find the x-intercept value of 2x + 3y = 12.",6,"","Set y = 0.","2x = 12; x = 6."),
Q("A line passes through (0, 2) and (3, 8). Choose its equation.","y = 2x + 2","","Compute slope from the points and use (0, 2).","Slope = 6 ÷ 3 = 2 and b = 2.",["y = 3x + 2","y = 2x + 2","y = 2x − 2","y = x + 3"],{type:"graph",points:[[0,2],[3,8]]})
],{type:"graph",lines:[[-2,6]],points:[[0,6],[1,4]]}),
M("Snow Park Boundaries","⛄","Use inequalities to decide where dogs can safely play on the map.","Reverse the inequality when multiplying or dividing by a negative.","Solve −2y ≥ 6x − 8.",["Divide every term by −2.","Reverse ≥ to ≤: y ≤ −3x + 4.","For ≤ or ≥, draw a solid boundary.","For y ≤, shade below the boundary."],"French Bulldog","This little bat-eared pup has a short muzzle, round eyes, and a funny, expressive face. French Bulldogs often enjoy companionship and short bursts of play.",[
Q("Solve −4x > 20.","x < −5","","Divide by −4 and reverse the symbol.","x < −5.",["x > −5","x < −5","x < 5","x > 5"]),
Q("How should y ≥ 2x − 1 be graphed?","Solid line, shade above","","Equality is included; greater y-values lie above.","Solid boundary, shade above.",["Dashed line, shade below","Solid line, shade below","Solid line, shade above","Dashed line, shade above"]),
Q("Which point satisfies y < x + 2?","(3, 1)","","Substitute both coordinates; strict inequality excludes equality.","At (3,1), 1 < 5 is true.",["(0, 2)","(1, 5)","(3, 1)","(−2, 1)"]),
Q("Which line is parallel to y = 4x − 1?","y = 4x + 6","","Parallel lines have equal slopes and different intercepts.","Both slopes are 4, with different intercepts.",["y = −4x + 1","y = 4x + 6","y = 1/4x − 1","y = x + 4"])
],{type:"graph",lines:[[-3,4]],shade:"below"}),
M("Two Trails Meet","🧭","Find where two sled tracks cross, and compare rescue plans.","Set two expressions equal to find the point of intersection.","Find the intersection of y = 2x + 1 and y = −x + 10.",["Set 2x + 1 = −x + 10.","Add x and subtract 1: 3x = 9.","Divide: x = 3.","Substitute: y = 2(3) + 1 = 7. POI = (3, 7)."],"Bernese Mountain Dog","This tricolour teddy-bear pup has a white blaze, black coat, and rust-coloured eyebrows. Bernese Mountain Dogs were bred for farm work and are often gentle companions.",[
Q("For y = x + 4 and y = −x + 12, find the x-coordinate of the intersection.",4,"","Set x + 4 = −x + 12.","2x = 8; x = 4.",null,{type:"graph",lines:[[1,4],[-1,12]]}),
Q("For the same lines, find the y-coordinate at x = 4.",8,"","Substitute x = 4 into either equation.","y = 4 + 4 = 8."),
Q("Plan A charges $20 + $5 per visit. Plan B charges $8 + $8 per visit. At how many visits are the costs equal?",4,"visits","Set 20 + 5x = 8 + 8x.","12 = 3x; x = 4."),
Q("A shelter sells calendars for $15 each. Fixed costs are $90 and each calendar costs $6 to print. How many calendars must be sold to break even?",10,"calendars","Revenue = cost: 15x = 90 + 6x.","9x = 90; x = 10.")
],{type:"graph",lines:[[2,1],[-1,10]],points:[[3,7]]}),
M("Winter Market Budget","🎁","Keep track of the rescue's supplies and changing prices.","Fixed dollars: V = P ± dt • repeated percent: V = P(1 ± r)ᵗ","A $200 item depreciates by 10% each year for 2 years.",["Convert 10% to 0.10.","Keep 90% each year: multiplier 0.90.","V = 200(0.90)² = 200(0.81).","The value after 2 years is $162."],"Cavalier King Charles Spaniel","With silky ears and enormous soft eyes, this chestnut-and-white pup enjoys a cosy blanket. Cavaliers are often affectionate and love time with people.",[
Q("A $600 sled loses $45 in value each year. What is it worth after 3 years?",465,"$","Fixed-dollar loss is 45 × 3.","600 − 135 = $465."),
Q("A $500 kennel increases in value by 8% of its current value each year. Find its value after 2 years.",583.2,"$","Multiply by 1.08 twice.","500 × 1.08² = $583.20."),
Q("A $120 crate drops in price to $90. What is the percent decrease?",25,"%","Divide the decrease by the original price.","(120 − 90) ÷ 120 × 100 = 25%."),
Q("Which is non-linear?","Losing 10% of current value each year","","A percentage of a changing amount creates changing dollar differences.","Repeated percentage depreciation is non-linear.",["Losing $10 each year","Losing 10% of current value each year","Adding $25 per day","Paying a fixed annual fee"])
]),
M("Measure the Snow Lodge","📏","Convert measurements so every rescue delivery fits.","Convert → multiply or divide by the given factor; square the factor for area.","Convert 3.5 m² to cm².",["1 m = 100 cm.","1 m² = 100 × 100 = 10,000 cm².","3.5 × 10,000 = 35,000 cm²."],"Samoyed","A cloud of white fluff with a smiling face! Samoyeds were originally bred for cold-weather work and are often sociable and active. This pup blends right into the snow.",[
Q("Convert 5.6 km to metres.",5600,"m","1 km = 1,000 m.","5.6 × 1,000 = 5,600 m."),
Q("Convert 125 lb to kg. Use 1 lb = 0.454 kg; round to 2 decimal places.",56.75,"kg","Multiply pounds by kilograms per pound.","125 × 0.454 = 56.75 kg."),
Q("Convert 2.4 m² to cm².",24000,"cm²","Square the length conversion factor: 100².","2.4 × 10,000 = 24,000 cm²."),
Q("Convert 41°F to Celsius using C = (F − 32) × 5/9.",5,"°C","Subtract 32 before multiplying by 5/9.","(41 − 32) × 5/9 = 5°C.")
]),
M("Sled-Speed Challenge","🛷","Help the snow patrol calculate journey times and compare rates.","Speed = distance ÷ time • time = distance ÷ speed","A sled travels 18 km in 45 minutes. What is its speed in km/h?",["Convert time: 45 ÷ 60 = 0.75 h.","Use speed = distance ÷ time.","18 ÷ 0.75 = 24 km/h."],"Labrador Retriever","A soft yellow coat, floppy ears, and big paws make this pup extra cuddly. Labradors are often friendly, enthusiastic, and interested in retrieving games.",[
Q("A dog sled travels 2,400 m in 80 seconds. Find speed.",30,"m/s","Divide distance by time.","2,400 ÷ 80 = 30 m/s."),
Q("Convert 72 km/h into m/s.",20,"m/s","Divide km/h by 3.6.","72 ÷ 3.6 = 20 m/s."),
Q("A snowmobile covers 45 km at 30 km/h. How long is the trip?",1.5,"hours","Time = distance ÷ speed.","45 ÷ 30 = 1.5 hours."),
Q("The graph shows distance from the shelter. From 0 to 3 min: 0 to 150 m. From 3 to 5 min: stays at 150 m. From 5 to 8 min: returns to 0. Find average speed for the full 8 min.",37.5,"m/min","Total distance includes the trip out and back; include the stop in elapsed time.","Total = 150 + 150 = 300 m; average = 300 ÷ 8 = 37.5 m/min.",null,{type:"trip",points:[[0,0],[3,150],[5,150],[8,0]]})
]),
M("Design a Snow Garden","🌲","Plan a play yard for the puppies, including circular and shaded areas.","Rectangle A = lw • triangle A = bh/2 • circle A = πr² • C = 2πr","A rectangular 10 m × 8 m yard has a circular pond of radius 2 m. Find grass area.",["Rectangle area = 10 × 8 = 80 m².","Pond area = π(2²) ≈ 12.57 m².","Subtract: 80 − 12.57 ≈ 67.43 m²."],"Shiba Inu","This fox-like red pup has little pointed ears, a curled tail, and a confident expression. Shibas are often alert and independent. This one seems curious about the snow-covered garden.",[
Q("A triangular puppy enclosure has base 12 m and perpendicular height 7 m. Find its area.",42,"m²","Multiply base by height, then divide by 2.","12 × 7 ÷ 2 = 42 m².",null,{type:"triangle",base:"12 m",height:"7 m"}),
Q("Find circumference of a circle with radius 6 cm. Use π = 3.14.",37.68,"cm","Circumference is 2πr, not πr².","2 × 3.14 × 6 = 37.68 cm."),
Q("A 12 cm × 9 cm rectangle has a semicircle of radius 3 cm removed. Find remaining area. Use π = 3.14; round to 2 decimals.",93.87,"cm²","Subtract half of πr² from the rectangle.","108 − (3.14 × 9 ÷ 2) = 93.87 cm².",null,{type:"semicircle"}),
Q("The radius of a circular snow patch doubles. How does its area change?","It becomes 4 times as large","","Area depends on r squared.","(2r)² = 4r².",["It doubles","It becomes 4 times as large","It stays the same","It increases by 2 cm²"])
],{type:"rectcircle"}),
M("Build a Puppy Cabin","🏠","Work out how much material and interior space a rescue cabin needs.","Rectangular prism V = lwh • SA = 2(lw + lh + wh) • Cylinder V = πr²h","A box is 8 cm long, 5 cm wide, and 3 cm high. Find its total surface area.",["Find the three face areas: 8×5 = 40, 8×3 = 24, 5×3 = 15.","Each face has an opposite twin: 2(40 + 24 + 15).","Surface area = 158 cm²."],"Australian Shepherd","A blue-merle puppy with bright eyes and a speckled coat. Australian Shepherds are often energetic and enjoy learning jobs. This one looks ready to supervise the cabin building.",[
Q("A rectangular puppy crate measures 9 cm × 6 cm × 4 cm. Find volume.",216,"cm³","Multiply all three dimensions.","9 × 6 × 4 = 216 cm³.",null,{type:"box",labels:["9 cm","6 cm","4 cm"]}),
Q("A closed rectangular box is 7 cm × 5 cm × 3 cm. Find total surface area.",142,"cm²","Calculate 2(lw + lh + wh).","2(35 + 21 + 15) = 142 cm²."),
Q("A cylindrical treat tin has radius 4 cm and height 10 cm. Find volume, using π = 3.14.",502.4,"cm³","Find area of its circular base first, then multiply by height.","3.14 × 4² × 10 = 502.4 cm³.",null,{type:"cylinder"}),
Q("All dimensions of a cube double. How many times larger is the volume?",8,"times","Volume has three dimensions.","2 × 2 × 2 = 8 times.")
],{type:"box",labels:["8 cm","5 cm","3 cm"]}),
M("The Snowy Ramp","📐","Check ramp and ladder lengths with right triangles.","a² + b² = c², where c is the hypotenuse.","A right triangle has legs 6 m and 8 m. Find the hypotenuse.",["Square the legs: 6² = 36, 8² = 64.","Add: c² = 100.","Take the square root: c = 10 m."],"Toy Poodle","The apricot curls, bright eyes, and tiny paws belong to a clever Toy Poodle. Poodles are often responsive learners and enjoy games. This pup has a particularly bouncy snow-day spirit.",[
Q("A right triangle has legs 9 cm and 12 cm. Find the hypotenuse.",15,"cm","Add 9² and 12², then take the square root.","√(81 + 144) = √225 = 15 cm.",null,{type:"right",labels:["12 cm","9 cm","?"]}),
Q("The hypotenuse is 13 m and one leg is 5 m. Find the other leg.",12,"m","Subtract 5² from 13².","√(169 − 25) = √144 = 12 m."),
Q("Do side lengths 7, 9, and 11 form a right triangle?","No","","Compare 7² + 9² with 11².","49 + 81 = 130, but 11² = 121.",["Yes","No"]),
Q("A diagonal runs across an 8 m by 15 m rectangular yard. Find the diagonal.",17,"m","The sides make the legs of a right triangle.","√(64 + 225) = √289 = 17 m.")
],{type:"right",labels:["8 m","6 m","?"]}),
M("Ice Palace Angles","🏰","Decode the missing angles in the snow palace roof.","Triangle angle sum = 180° • straight line = 180° • right angle = 90°","Two angles in a triangle are 47° and 68°. Find the third.",["Add the known angles: 47 + 68 = 115°.","Subtract from 180°: 180 − 115 = 65°.","Check: 47 + 68 + 65 = 180°."],"Pomeranian","This tiny orange fluffball has a fox-like face and a plumed tail. Pomeranians are often lively and alert, despite their small size. This puppy looks like a little pom-pom in the snow.",[
Q("A triangle has angles 38° and 79°. Find the missing angle.",63,"°","Subtract the two angles from 180°.","180 − 38 − 79 = 63°.",null,{type:"angles",labels:["38°","79°","?"]}),
Q("An isosceles triangle has a vertex angle of 44°. Find each equal base angle.",68,"°","Subtract from 180°, then divide by 2.","(180 − 44) ÷ 2 = 68°."),
Q("One angle on a straight line is 123°. Find its adjacent angle.",57,"°","Angles on a straight line sum to 180°.","180 − 123 = 57°."),
Q("The exterior angle of a triangle equals the sum of its two opposite interior angles. Those angles are 42° and 63°. Find the exterior angle.",105,"°","Add the two opposite interior angles.","42 + 63 = 105°.")
],{type:"angles",labels:["47°","68°","?"]}),
M("Grand Winter Rescue","🏆","Complete a mixed exam challenge and welcome the final puppy.","Read → choose a strategy → calculate → check units.","A room measures 10 m by 6 m. Both dimensions shrink by 20%. Find the new area.",["Keep 80% of each dimension: 10×0.8 = 8, 6×0.8 = 4.8.","New area = 8 × 4.8 = 38.4 m².","Check: old area = 60, so new area is 64% of the original."],"Dalmatian","This snowy white pup has distinctive black spots, a lively expression, and long legs. Dalmatians are often active and curious. The final recruit is ready to join the winter rescue family!",[
Q("A room's length and width each shrink by 20%. What is the percent decrease in its area?",36,"%","Area keeps 0.8 × 0.8 = 0.64 of its previous value.","100% − 64% = 36%."),
Q("A line has slope 4 and y-intercept −2. What is y when x = 7?",26,"","Substitute x into y = 4x − 2.","4(7) − 2 = 26."),
Q("A circle's radius grows by 3 cm per second. At 4 seconds, find circumference, starting at radius 0. Use π = 3.14.",75.36,"cm","Find r = 3 × 4, then use C = 2πr.","2 × 3.14 × 12 = 75.36 cm."),
Q("A delivery truck travels 120 km in 1.5 hours, then 60 km in 1 hour. Find average speed for the full journey.",72,"km/h","Use total distance divided by total time, not average of two speeds.","180 ÷ 2.5 = 72 km/h.")
])
];

// Interactive graph challenges are appended to preserve every existing question index.
// The answers are human-readable for the teacher dashboard; the graph task checks plotted work.
const G=(prompt,answer,hint,why,graphTask)=>({...Q(prompt,answer,"",hint,why),graphTask});
MISSIONS[3].qs.push(
  G("Plot all four points from this table: x = 0, 1, 2, 3 and y = 2, 4, 6, 8. Tap each coordinate on the graph.","(0, 2), (1, 4), (2, 6), (3, 8)","Start at the origin. Move horizontally to x, then vertically to y. For (1, 4), go right 1 and up 4.","The four points form a straight pattern, increasing by 2 each time.",{kind:"points",count:4,expected:[[0,2],[1,4],[2,6],[3,8]],bounds:[-2,5,-2,9]})
);
MISSIONS[4].qs.push(
  G("Build a line with slope 2 through (0, 1). Plot (0, 1), then another point on the line.","Any two distinct points on y = 2x + 1 including (0, 1)","Begin at (0, 1). Rise 2 and run 1 to reach (1, 3).","The slope is 2 ÷ 1 = 2; the complete line is y = 2x + 1.",{kind:"line",count:2,m:2,b:1,required:[[0,1]],bounds:[-5,5,-6,6]})
);
MISSIONS[5].qs.push(
  G("Graph y = −x + 3. Plot any two different points that make the equation true.","Line y = −x + 3","Start at the y-intercept (0, 3). Slope −1 means down 1 and right 1.","For example, (0, 3) and (1, 2) are on the line.",{kind:"line",count:2,m:-1,b:3,bounds:[-5,5,-5,6]}),
  G("Graph 2x + 3y = 6 using its intercepts. Plot the x-intercept and the y-intercept.","(3, 0) and (0, 2)","For x-intercept set y = 0; for y-intercept set x = 0.","The x-intercept is (3, 0), the y-intercept is (0, 2). Connect them.",{kind:"line",count:2,m:-2/3,b:2,required:[[3,0],[0,2]],bounds:[-5,5,-5,5]})
);
MISSIONS[6].qs.push(
  G("Graph y ≥ x − 2. Plot two points on the boundary, choose solid or dashed, then select the region to shade.","Solid boundary y = x − 2; shade above","Start at (0, −2) and use slope 1. The ≥ symbol includes the boundary and means shade above.","The line is solid because equality is allowed; shade above it.",{kind:"inequality",count:2,m:1,b:-2,line:"solid",shade:"above",bounds:[-5,5,-5,5]}),
  G("Graph y < −2x + 4. Plot two boundary points and select the correct line style and shaded region.","Dashed boundary y = −2x + 4; shade below","Start at (0, 4), then go down 2 and right 1. A strict < excludes the boundary.","Use a dashed line and shade below; for example, the origin satisfies 0 < 4.",{kind:"inequality",count:2,m:-2,b:4,line:"dashed",shade:"below",bounds:[-5,5,-5,6]})
);
MISSIONS[7].qs.push(
  G("The graph shows y = x + 1 (blue) and y = −x + 5 (purple). Tap the point where the lines intersect.","(2, 3)","Look where the two coloured lines cross. Read the x-coordinate first.","Both lines have y = 3 when x = 2. The point of intersection is (2, 3).",{kind:"points",count:1,expected:[[2,3]],givenLines:[[1,1],[-1,5]],bounds:[-5,5,-5,6]})
);
MISSIONS[10].qs.push(
  G("Build a distance-from-home graph. At 0 h the puppy patrol is home (0 km), at 2 h it is 4 km away, at 4 h it is still 4 km away, and at 6 h it is home. Plot the four points in any order.","(0, 0), (2, 4), (4, 4), (6, 0)","Time is on the horizontal axis. Distance from home is on the vertical axis. Plot each pair, then look at the connecting path.","The flat section means the patrol stopped; the downward section means it returned home.",{kind:"path",count:4,expected:[[0,0],[2,4],[4,4],[6,0]],bounds:[0,7,0,6],axis:["Time (h)","Distance (km)"]})
);
