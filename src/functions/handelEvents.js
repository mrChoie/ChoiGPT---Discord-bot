module.exports = (client) => {
    client.handleEvents = async (eventFiles, path) => {
        for (const file of eventFiles) {
            const event = require(`../events/${file}`);
            if (event.once) {
                client.once(event.name, (...args) => event.execute(...args, client));
            } else {
                client.on(event.name, (...args) => event.execute(...args, client));
            }
        }
    };
}

function startCollector(interaction, message, gameState) {
  const collector = message.createMessageComponentCollector({
    time: 60_000 // 1 minute
  });

  collector.on("collect", async (btn) => {
    if (btn.user.id !== interaction.user.id) {
      return btn.reply({ content: "Not your game 😤", ephemeral: true });
    }

    const index = Number(btn.customId.split("_")[1]);

    if (gameState.board[index] || gameState.gameOver) {
      return btn.deferUpdate();
    }

    // User move
    gameState.board[index] = "❌";

    if (checkWin(gameState.board, "❌")) {
      gameState.gameOver = true;
      collector.stop("USER_WIN");
      return endGame(btn, gameState, "You win 🎉");
    }

    if (isDraw(gameState.board)) {
      gameState.gameOver = true;
      collector.stop("DRAW");
      return endGame(btn, gameState, "It's a draw 🤝");
    }

    // Bot move
    botMove(gameState.board);

    if (checkWin(gameState.board, "⭕")) {
      gameState.gameOver = true;
      collector.stop("BOT_WIN");
      return endGame(btn, gameState, "Bot wins 🤖");
    }

    await btn.update({
      embeds: [createGameEmbed(gameState.board)],
      components: createBoardButtons(gameState.board)
    });
  });

  collector.on("end", async (_, reason) => {
    if (!gameState.gameOver) {
      await message.edit({
        embeds: [createGameEmbed(gameState.board, "Game expired ⏰")],
        components: []
      });
    }
  });
}
