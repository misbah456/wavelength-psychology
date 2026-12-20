'use strict';
// References describe the underlying activities. A round is not a measure of progress.
const adultNotes={
 'story-stage':['Taking turns as storytellers',
  'Each player adds a detail and leaves room for a partner’s idea. A move or a change of expression can be a whole turn.',
  'Put a fox at the edge of the picture. “I wonder if the fox wants to come closer.” Wait for the child to show you. Replay a favorite moment together.',
  'Next turn copies the picture. An object may appear many times because the game carried it over. Let the storyteller decide what matters.','play'],
 'first-day':['Asking for support in a new place',
  'The child can rehearse a first step, name a feeling or try a request as the new student. Excitement and worry can show up together.',
  'Offer to play Ms. June. “Would you like me to wait here or walk in with you?” Let the child point, answer in character or suggest a different way to help.',
  'Offer Quiet scene before entering. It changes the room on screen. The player can still feel exactly the same, and the story can stop in the hall.','school'],
 'brain-buttons':['Choosing a way to pause',
  'Pip offers four kinds of breaks. The child can try a gentle breath, imagine a place, move or notice something nearby.',
  'In Five senses, take turns finding one texture. “My sleeve feels a little scratchy.” Let the child point to a texture or skip to another sense.',
  'Watching counts. Skip any uncomfortable prompt. For fewer words, choose No narration in Play settings and leave music on if the child likes it.','relax'],
 'stop-and-go':['Pausing and switching rules',
  'The player decides whether to tap or wait. In Switch, the same sign calls for a different response halfway through.',
  'Choose My pace. Trace an arrow and a square in the air. Ask the child to tell you what to do for each sign, then try it again when the rule changes.',
  'A missed sign is a chance to check the rule together. Use untimed play over video so a delay doesn’t rush the child.','thinking'],
 'copy-cat':['Remembering a pattern',
  'Echo asks the player to hold a short sequence in mind. Reverse asks them to work through it backwards.',
  'Choose Compose and invite the child to make a two-note tune for you. Say the shapes aloud while you copy it. “How would you remember it?”',
  'Try tapping a table, pointing to shapes or calling out numbers. Keep the same short tune for another round if that feels right.','thinking'],
 'friend-match':['Sharing clues and taking turns',
  'In Team, one person turns over a card and the other looks for its partner. Both players can share what they remember.',
  'Choose three pairs. After a mismatch, name one useful clue. “Now we know who’s in that corner.” Leave the cards in view until the child chooses Next turn.',
  'Let the child direct both turns by pointing or calling out card numbers. You can do the tapping.','thinking'],
 'three-in-a-row':['Planning and revising a move',
  'The player can picture another player’s next move. Team puzzle gives both players a shared goal.',
  'While playing against Bird, ask, “Where might Bird go next?” After Bird moves, use Undo to try a different plan.',
  'Use Large board numbers in Play settings to call out moves. In Team puzzle, trace a line between two cats and look for the empty square together.','thinking'],
 'story-trails':['Considering another point of view',
  'A story gives the child a way to explore mixed feelings and different explanations without talking about a personal experience.',
  'Before opening Another view, ask, “What do we know for sure? What are we guessing?” Read the clue together and see whether either guess changes.',
  'Try My own idea or let the character stay undecided. Keep the focus on the story unless the player wants to share more.','feelings'],
 'weather-maker':['Showing a feeling without words',
  'The child can layer different kinds of weather to show how a moment feels, or simply make a sky they like.',
  'Make two skies for two people at the same party. Ask, “What would you like me to notice?” Let the child point to a detail or leave the pictures as they are.',
  'A storm can just be a storm. There’s no need to end with sunshine.','feelings'],
 'pocket-worlds':['Following the child’s lead',
  'The child directs a little world. The adult practices noticing, describing and waiting for an invitation.',
  'Let the child place the first piece. Describe one move. “You put the butterfly up high.” Wait to see what happens before asking to add a piece.',
  'Let the child change or remove your pieces. Take the scene at face value unless they offer a meaning.','play']
};
const noteSources={
 school:['American Academy of Pediatrics · Back-to-school tips','https://www.healthychildren.org/English/ages-stages/gradeschool/school/Pages/Back-to-School-Tips.aspx'],
 relax:['Child Mind Institute · Relaxation skills','https://childmind.org/resources/mental-health-fitness/relaxation-skills/'],
 feelings:['Child Mind Institute · Understanding feelings','https://childmind.org/resources/mental-health-fitness/understanding-feelings/'],
 thinking:['Harvard Center on the Developing Child · Activities guide','https://developingchild.harvard.edu/resources/handouts-tools/activities-guide-enhancing-and-practicing-executive-function-skills/'],
 play:['CDC · Child-led play','https://www.cdc.gov/parenting-toddlers/communication/child-led-play.html']
};
function showNotes(id){
 el('notes12')?.remove();
 if(!adultNotes[id])return;
 const [head,why,how,tip,ref]=adultNotes[id],details=document.createElement('details');
 const links=(id==='first-day'?[ref,'relax']:[ref]).map(key=>'<a href="'+noteSources[key][1]+'" target="_blank" rel="noopener noreferrer">'+noteSources[key][0]+'</a>').join('<br>');
 details.id='notes12';
 details.innerHTML='<summary>For adults · What this game practices</summary><div class="noteBody"><h3>'+head+'</h3><p>'+why+'</p>'+
  '<p><strong>Try it together</strong><br>'+how+'</p><p>'+tip+'</p>'+
  '<p class="source12">These ideas are for play and conversation. A round can’t measure a child’s progress.</p><p class="source12">'+links+'</p></div>';
 el('foot').before(details)
}
