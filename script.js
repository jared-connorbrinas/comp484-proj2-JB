// Store the pet's statistics in one object.
var pet_info = { name: 'Gengar', weight: 89, happiness: 50, energy: 100 };

// Arrays provide a different possible response for each action.
var dialogue = {
  treat: ['Rare candy! Delicious!', 'More snacks, please!'],
  play: ['Hehehe! That was fun!', 'You are my favorite trainer!'],
  exercise: ['Ghosts do not need cardio!', 'Phew, that was exhausting.'],
  rest: ['Time to haunt some dreams...', 'I feel refreshed!'],
  haunt: ['Boo! Did I scare you?', 'Nobody saw that coming!']
};

$(function () {
  checkAndUpdatePetInfoInHtml();
  $('.treat-button').click(clickedTreatButton);
  $('.play-button').click(clickedPlayButton);
  $('.exercise-button').click(clickedExerciseButton);
  $('.rest-button').click(clickedRestButton);
  $('.haunt-button').click(clickedHauntButton);
  $('.reset-button').click(resetPet);
});

function clickedTreatButton() {
  pet_info.weight += 2;
  pet_info.happiness += 10;
  finishAction('treat');
}

function clickedPlayButton() {
  pet_info.weight -= 1;
  pet_info.happiness += 15;
  pet_info.energy -= 5;
  finishAction('play');
}

function clickedExerciseButton() {
  pet_info.weight -= 2;
  pet_info.happiness -= 5;
  pet_info.energy -= 10;
  finishAction('exercise');
}

function clickedRestButton() {
  pet_info.energy += 20;
  pet_info.happiness += 5;
  finishAction('rest');
}

function clickedHauntButton() {
  pet_info.happiness += 10;
  pet_info.energy -= 15;
  finishAction('haunt');
}

function finishAction(action) {
  checkAndUpdatePetInfoInHtml();
  var messages = dialogue[action];
  showMessage(messages[Math.floor(Math.random() * messages.length)]);
  var pet = $('.pet-image');
  pet.removeClass('treat play exercise rest haunt');
  // Force a layout update so repeated clicks restart the CSS animation.
  void pet[0].offsetWidth;
  pet.addClass(action);
  // Unique jQuery method 1: fadeTo(duration, opacity) animates opacity
  // to a number between 0 and 1. Haunting makes Gengar translucent.
  // Other actions restore full opacity. stop clears queued animations.
  pet.stop(true, true).fadeTo(350, action === 'haunt' ? 0.25 : 1);
}

function showMessage(message) {
  // Unique jQuery method 2: slideDown(duration) reveals a hidden element
  // by animating its height. Hide and replace the dialogue first, then
  // reveal it over 200 milliseconds. stop prevents animation buildup.
  $('.dialogue').stop(true, true).hide().text(message).slideDown(200);
}

function checkAndUpdatePetInfoInHtml() {
  checkWeightAndHappinessBeforeUpdating();
  updatePetInfoInHtml();
}

function checkWeightAndHappinessBeforeUpdating() {
  if (pet_info.weight < 0) pet_info.weight = 0;
  if (pet_info.happiness < 0) pet_info.happiness = 0;
  if (pet_info.happiness > 100) pet_info.happiness = 100;
  if (pet_info.energy < 0) pet_info.energy = 0;
  if (pet_info.energy > 100) pet_info.energy = 100;
}

function updatePetInfoInHtml() {
  $('.name').text(pet_info.name);
  $('.weight').text(pet_info.weight);
  $('.happiness').text(pet_info.happiness);
  $('.energy').text(pet_info.energy);
  $('.happiness-bar').val(pet_info.happiness);
  $('.energy-bar').val(pet_info.energy);
}

function resetPet() {
  pet_info = { name: 'Gengar', weight: 89, happiness: 50, energy: 100 };
  $('.pet-image').stop(true, true).removeClass('treat play exercise rest haunt').css('opacity', 1);
  checkAndUpdatePetInfoInHtml();
  showMessage('A fresh start! Hehehe!');
}
