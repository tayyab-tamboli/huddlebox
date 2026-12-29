// Sketch Clash words: everyday things that are fun to draw and fair to guess.
// Family-friendly, one or two words, no names or brands. Add your own freely.

export const WORDS = `
apple, banana, cherry, grapes, lemon, pineapple, watermelon, carrot, pizza, burger, sandwich, cookie,
cake, cupcake, ice cream, donut, popcorn, egg, cheese, bread, noodles, sushi, taco, candy, lollipop,
coffee, teapot, cat, dog, fish, bird, horse, cow, pig, sheep, chicken, duck, rabbit, mouse, snake,
turtle, frog, lion, tiger, elephant, giraffe, monkey, zebra, bear, panda, penguin, owl, shark, whale,
octopus, crab, snail, spider, butterfly, bee, ant, ladybug, dinosaur, dragon, unicorn, bat, camel,
kangaroo, jellyfish, starfish, house, castle, tent, igloo, bridge, tower, lighthouse, windmill, school,
hospital, barn, car, bus, train, plane, boat, rocket, bicycle, helicopter, tractor, truck, submarine,
scooter, skateboard, sun, moon, star, cloud, rain, rainbow, snowman, tornado, volcano, mountain,
island, river, beach, desert, tree, flower, cactus, mushroom, leaf, forest, palm tree, pumpkin,
phone, laptop, television, camera, robot, clock, lamp, key, lock, umbrella, glasses, hat, crown,
shoe, sock, shirt, dress, backpack, ring, necklace, watch, wallet, scissors, pencil, book, envelope,
gift, balloon, guitar, piano, drum, trumpet, violin, microphone, headphones, ball, kite, yoyo,
puzzle, dice, board game, trophy, medal, football, basketball, tennis, bowling, golf, swimming,
skiing, surfing, fishing, camping, doctor, teacher, chef, pirate, ninja, astronaut, wizard, king,
queen, ghost, vampire, zombie, mermaid, superhero, toothbrush, bathtub, bed, chair, sofa, door,
window, stairs, fence, ladder, bucket, candle, fire, heart, smile, eye, nose, ear, hand, foot,
tooth, brain, skeleton, anchor, compass, map, treasure, flag, sword, shield, bow and arrow, cannon,
snowflake, sandcastle, campfire, fireworks, birthday, wedding, spaceship, alien, planet, comet,
satellite, waterfall, cave, bridge, swing, slide, seesaw, carousel, roller coaster, ferris wheel,
hamburger, hot dog, french fries, milkshake, toaster, fridge, oven, microwave, kettle, fork, spoon,
knife, plate, cup, bottle, jar, basket, suitcase, magnet, battery, light bulb, rocket ship, parachute,
strawberry, pear, corn, broccoli, pancake, pretzel, coconut, crocodile, hedgehog, flamingo, dolphin,
squirrel, parrot, worm, caterpillar, seahorse, peacock, hammer, broom, paintbrush, hourglass,
telescope, mailbox, traffic light, bow tie, glove, button, crayon, sled, bench, fountain, pyramid,
ambulance, fire truck, iceberg, lightning, nest, bone
`.split(',').map((w) => w.trim()).filter(Boolean).filter((w, i, all) => all.indexOf(w) === i);
