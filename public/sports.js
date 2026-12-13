const sports=`Sprinting|track|solo|speed power|fast|1|Try a coached sprint session and practise the start over a short distance.
Distance running|track|solo group|stamina calm|steady|1|Join a beginner run and walk group and find a pace you enjoy.
High jump|track|solo|power style|fast|1|Ask an athletics club for a jumps taster and learn the curved approach.
Long jump|track|solo|speed power|fast|1|Try a jumps group and practise finding the take-off board.
Swimming|pool|solo group|stamina calm|steady|2|Book a lesson at your level and try a relaxed length with a coach.
Artistic swimming|pool|team|style stamina|steady|2|Ask a club for an introductory session on floating and moving in sync.
Diving|pool|solo pair|style skill|fast|2|Try a coached introduction at a diving pool, starting with dry-land shapes.
Water polo|pool|team|stamina tactics|fast|2|Visit a water polo club for a passing and movement session.
Table tennis|hall|pair solo|speed tactics|fast|1|Borrow a bat at a club social and aim for ten consecutive returns.
Tennis|court hall|pair solo|skill stamina|fast|2|Join a beginner group using slower balls and play a short rally.
Badminton|hall|pair team|speed skill|fast|1|Try a club night and learn a short serve before a doubles game.
Squash|hall|pair|speed stamina|fast|2|Book an introductory court session and practise straight drives.
Basketball|court hall|team|speed tactics|fast|1|Try a half-court game and practise give-and-go passes.
3x3 basketball|court|team|skill speed|fast|1|Join a local half-court session and play a short three-a-side game.
Football|field|team|stamina tactics|fast|1|Try a small-sided kickabout with a local community group.
Hockey|field|team|speed skill|fast|2|Find a hockey club taster with loan sticks and practise a push pass.
Rugby sevens|field|team|power speed|fast|1|Start with a touch session and practise passing on the move.
Flag football|field|team|speed tactics|fast|1|Join a non-contact flag session and learn one passing route.
Cricket|field|team|skill tactics|steady|1|Look for a softball cricket taster and try batting and bowling.
Lacrosse sixes|field|team|speed skill|fast|2|Ask a club for loan kit and try catching with a partner.
Volleyball|hall|team|power tactics|fast|1|Join a beginners’ session and practise keeping a rally alive.
Beach volleyball|court|pair team|power stamina|fast|1|Visit a sand court and practise receiving a serve with a partner.
Handball|hall|team|power speed|fast|1|Try a beginner club drill on passing into space.
Golf|field|solo group|skill calm|steady|2|Borrow a club at a driving range or try a putting green.
Fencing|hall|pair|speed tactics|fast|2|Join a supervised beginners’ course with club equipment.
Judo|hall|pair|power tactics|fast|1|Attend a beginner class to learn balance and safe landings.
Taekwondo|hall|solo pair|speed style|fast|2|Try a beginner class focused on footwork and patterns.
Boxing|hall|solo pair|power stamina|fast|1|Book a non-contact introduction to footwork and pad work.
Wrestling|hall|pair|power skill|fast|1|Ask for a coached introduction to stance and movement.
Weightlifting|hall|solo|power skill|fast|2|Find a weightlifting club that teaches technique with a training bar.
Artistic gymnastics|hall|solo group|power style|fast|2|Start with a recreational floor and balance class.
Rhythmic gymnastics|hall|solo group|style skill|steady|2|Try a recreational class and explore ribbon patterns.
Trampolining|hall|solo|style power|fast|2|Book a coached recreational class and practise controlled stops.
Sport climbing|hall hills|solo group|power tactics|steady|2|Book an induction at a climbing wall and solve an easy route.
Skateboarding|court|solo group|style skill|fast|1|Join a skate school with loan pads and practise rolling and stopping.
Road cycling|track hills|solo group|stamina speed|steady|2|Try a traffic-free cycling session before a club ride.
Track cycling|hall track|solo team|speed power|fast|3|Book a velodrome induction with a hire bike.
Mountain biking|hills|solo group|stamina skill|fast|2|Try a coached green trail session with a hire bike.
BMX racing|track|solo|power speed|fast|2|Try a BMX track induction with loan equipment.
BMX freestyle|court|solo|style power|fast|2|Ask a skatepark for a coached BMX basics session.
Rowing|water|team solo|stamina power|steady|2|Look for a learn-to-row course and try the stroke on a rowing machine.
Canoe sprint|water|solo team|speed power|fast|2|Join a flat-water club taster with kit provided.
Canoe slalom|water|solo|skill tactics|fast|2|Try steering between gates at a coached flat-water session.
Sailing|water|pair team solo|tactics calm|steady|3|Book a dinghy taster with a local sailing centre.
Surfing|water|solo group|style calm|steady|2|Try a beginner surf school with board and wetsuit hire.
Triathlon|pool track water|solo|stamina tactics|steady|2|Join a novice club session in one discipline and ask about transitions.
Equestrian dressage|field|solo|skill calm|steady|3|Visit a riding school for a beginner lesson on posture and balance.
Alpine skiing|snow|solo group|speed skill|fast|3|Book a first lesson at a dry slope or indoor snow centre.
Snowboarding|snow|solo group|style speed|fast|3|Find an introductory snowboard lesson with kit hire.
Cross-country skiing|snow hills|solo group|stamina calm|steady|3|Ask a Nordic ski club about introductory roller skiing.
Curling|snow|team|tactics skill|steady|2|Join a try-curling session to learn delivery and sweeping.
Figure skating|snow|solo pair|style skill|steady|2|Try a learn-to-skate course starting with balance and edges.
Short track speed skating|snow|solo team|speed tactics|fast|3|Start with basic skating lessons and ask about the rink’s speed club.
Ice hockey|snow|team|speed power|fast|3|Ask a rink about learn-to-play sessions with rental equipment.
Wheelchair racing|track|solo group|speed stamina|fast|2|Ask a wheelchair athletics club for a taster with a loan racing chair.
Wheelchair basketball|hall|team|speed tactics|fast|1|Find a club open day with sports chairs and try passing on the move.
Boccia|hall|solo team pair|skill calm tactics|steady|1|Visit a boccia session and try landing a ball close to the jack, using a ramp if preferred.
Goalball|hall|team|speed tactics|fast|1|Join a club taster and practise tracking the audible ball with your teammates.
Sitting volleyball|hall|team|power speed|fast|1|Ask a club about a seated passing drill with a low net.
Wheelchair tennis|court hall|solo pair|skill stamina|fast|2|Look for a wheelchair tennis open day with loan chairs and try the two-bounce rule.`.split('\n').map(line=>{let [name,env,format,traits,pace,cost,tryit]=line.split('|');return {name,env,format,traits,pace,cost:+cost,tryit}})
