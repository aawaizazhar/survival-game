let health;
while (true) {
  health = Number(prompt("Enter your health (1-100):"));
  if (health >= 1 && health <= 100) {
    break;
  }
  alert("❌ Invalid health! Please enter a value between 1 and 100.");
}

let hunger;
while (true) {
  hunger = Number(prompt("Enter your hunger (1-100):"));
  if (hunger >= 1 && hunger <= 100) {
    break;
  }
  alert("❌ Invalid hunger! Please enter a value between 1 and 100.");
}

let energy;
while (true) {
  energy = Number(prompt("Enter your energy (1-100):"));
  if (energy >= 1 && energy <= 100) {
    break;
  }
  alert("❌ Invalid energy! Please enter a value between 1 and 100.");
}

let thirst;
while (true) {
  thirst = Number(prompt("Enter your thirst (1-100):"));
  if (thirst >= 1 && thirst <= 100) {
    break;
  }
  alert("❌ Invalid thirst! Please enter a value between 1 and 100.");
}

for (let day = 1; day <= 7; day++) {
  hunger += 10;
  energy -= 5;
  thirst += 15;

  let message = `📅 Day ${day}\n`;
  message += "═════════════════════\n";

  if (hunger > 90) {
    health -= 20;
    message += "⚠️ CRITICAL: You are extremely starving!\n";
  } else if (hunger > 80) {
    health -= 15;
    message += "⚠️ You are starving!\n";
  } else if (hunger > 60) {
    health -= 5;
    message += "🍽️ You are getting hungry.\n";
  } else if (hunger < 30) {
    health += 5;
    message += "💚 Your health improved from good nutrition!\n";
  }

  if (thirst > 90) {
    health -= 25;
    message += "💧 CRITICAL: You are severely dehydrated!\n";
  } else if (thirst > 80) {
    health -= 15;
    message += "💧 You are very thirsty!\n";
  } else if (thirst > 60) {
    health -= 5;
    message += "🥤 You need water soon.\n";
  } else if (thirst < 30) {
    health += 3;
    message += "💧 Well hydrated!\n";
  }

  if (energy < 20) {
    health -= 10;
    message += "😴 You are exhausted!\n";
  } else if (energy < 40) {
    health -= 5;
    message += "😪 You are getting tired.\n";
  } else if (energy > 80) {
    health += 3;
    message += "⚡ High energy boost!\n";
  }

  if (health <= 0) {
    alert(
      `💀 You died on day ${day}\n\nFinal Stats:\nHealth: 0\nHunger: ${hunger}\nEnergy: ${energy}\nThirst: ${thirst}`,
    );
    break;
  }

  message += "═════════════════════\n";
  message += `❤️  Health: ${health}\n`;
  message += `🍽️  Hunger: ${hunger}\n`;
  message += `⚡ Energy: ${energy}\n`;
  message += `💧 Thirst: ${thirst}`;
  alert(message);
}

if (health > 0) {
  alert(
    `🎉 CONGRATULATIONS! You survived all 7 days!\n\nFinal Stats:\n❤️  Health: ${health}\n🍽️  Hunger: ${hunger}\n⚡ Energy: ${energy}\n💧 Thirst: ${thirst}`,
  );
}
