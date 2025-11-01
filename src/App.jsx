import React, { useState, useEffect } from 'react';

const CHARACTERS = [
  { name: 'Cipher', color: '#3B82F6', icon: '🔐' },
  { name: 'Firewall', color: '#EF4444', icon: '🛡️' },
  { name: 'Byte', color: '#10B981', icon: '💾' },
  { name: 'Protocol', color: '#F59E0B', icon: '🔧' }
];

const LEVELS = [
  {
    id: 1,
    name: 'SQL Basics',
    description: 'Learn the fundamentals of SQL queries',
    icon: '🔑',
    difficulty: 'easy',
    boardSize: 30,
    specialTiles: [5, 12, 18, 25],
    securePortTiles: [3, 10, 20],
    firewallTrapTiles: [7, 15, 23],
    challenges: [
      {
        type: 'quiz',
        question: 'Which SQL statement is used to retrieve data from a database?',
        options: ['GET', 'SELECT', 'RETRIEVE', 'FETCH'],
        correctAnswer: 1,
        explanation: 'SELECT is the SQL statement used to retrieve data from a database table.',
        points: 10
      },
      {
        type: 'quiz',
        question: 'What does SQL stand for?',
        options: ['Structured Query Language', 'Simple Question Language', 'Standard Query List', 'System Query Language'],
        correctAnswer: 0,
        explanation: 'SQL stands for Structured Query Language, used for managing relational databases.',
        points: 10
      },
      {
        type: 'quiz',
        question: 'Which keyword is used to sort the result set in SQL?',
        options: ['SORT', 'ORDER BY', 'ARRANGE', 'GROUP BY'],
        correctAnswer: 1,
        explanation: 'ORDER BY is used to sort the result set in ascending or descending order.',
        points: 15
      },
      {
        type: 'quiz',
        question: 'Which SQL statement is used to insert new data into a database?',
        options: ['ADD', 'INSERT INTO', 'PUT', 'CREATE'],
        correctAnswer: 1,
        explanation: 'INSERT INTO is the SQL statement used to add new records to a database table.',
        points: 20
      }
    ],
    securePortInfos: [
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: The SELECT statement is the foundation of SQL queries. It allows you to retrieve specific data from your database tables. Always specify the columns you need instead of using SELECT * for better performance!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: Use the WHERE clause to filter your data efficiently. This helps you retrieve only the records that meet specific conditions, making your queries faster and more precise!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: The ORDER BY clause helps organize your results. You can sort data in ascending (ASC) or descending (DESC) order to make it more readable and useful!',
        icon: '⚡'
      }
    ],
    firewallTrapInfos: [
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Forgetting to use WHERE in UPDATE or DELETE statements can modify or remove ALL records in your table! Always double-check your conditions before executing these commands.',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Be careful with NULL values in SQL. NULL is not the same as zero or an empty string. Use IS NULL or IS NOT NULL to check for NULL values, not = or !=.',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Avoid using SELECT * in production code. It retrieves all columns even if you don\'t need them, wasting resources and potentially exposing sensitive data.',
        icon: '🔥'
      }
    ]
  },
  {
    id: 2,
    name: 'SQL Intermediate',
    description: 'Master JOINs and aggregate functions',
    icon: '🎣',
    difficulty: 'medium',
    boardSize: 40,
    specialTiles: [7, 15, 23, 31, 38],
    securePortTiles: [5, 14, 25, 35],
    firewallTrapTiles: [10, 18, 28, 37],
    challenges: [
      {
        type: 'quiz',
        question: 'Which JOIN returns all records from the left table and matched records from the right table?',
        options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN'],
        correctAnswer: 1,
        explanation: 'LEFT JOIN returns all records from the left table and the matched records from the right table. Unmatched records from the right table will be NULL.',
        points: 15
      },
      {
        type: 'quiz',
        question: 'Which function is used to count the number of rows in SQL?',
        options: ['SUM()', 'COUNT()', 'TOTAL()', 'NUMBER()'],
        correctAnswer: 1,
        explanation: 'COUNT() is an aggregate function that returns the number of rows that match a specified condition.',
        points: 15
      },
      {
        type: 'quiz',
        question: 'What does the WHERE clause do in SQL?',
        options: ['Sorts the results', 'Filters records based on a condition', 'Groups records', 'Joins tables'],
        correctAnswer: 1,
        explanation: 'The WHERE clause is used to filter records and extract only those that fulfill a specified condition.',
        points: 20
      },
      {
        type: 'quiz',
        question: 'Which SQL clause is used to group rows that have the same values?',
        options: ['GROUP BY', 'ORDER BY', 'HAVING', 'DISTINCT'],
        correctAnswer: 0,
        explanation: 'GROUP BY is used to group rows that have the same values in specified columns, often used with aggregate functions.',
        points: 20
      }
    ],
    securePortInfos: [
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: INNER JOIN returns only matching records from both tables. Use it when you need data that exists in both tables. It\'s the most common type of JOIN!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: Aggregate functions like COUNT(), SUM(), AVG(), MIN(), and MAX() help you analyze data. Combine them with GROUP BY to get powerful insights from your database!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: Use aliases (AS keyword) to make your queries more readable. They give temporary names to tables and columns, making complex queries easier to understand!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: The DISTINCT keyword removes duplicate rows from your result set. Use it when you need unique values from a column!',
        icon: '⚡'
      }
    ],
    firewallTrapInfos: [
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Forgetting the ON clause in a JOIN creates a Cartesian product, combining every row from one table with every row from another. This can create millions of unwanted rows!',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: When using GROUP BY, all columns in SELECT must either be in GROUP BY or be aggregate functions. Mixing them incorrectly causes errors!',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Be careful with NULL values in aggregate functions. COUNT(*) counts all rows, but COUNT(column) ignores NULL values. This can lead to unexpected results!',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Using too many JOINs can slow down your queries significantly. Consider breaking complex queries into smaller ones or using indexes to improve performance!',
        icon: '🔥'
      }
    ]
  },
  {
    id: 3,
    name: 'SQL Advanced & Security',
    description: 'Master complex queries and SQL injection prevention',
    icon: '🛡️',
    difficulty: 'hard',
    boardSize: 50,
    specialTiles: [9, 18, 27, 36, 45],
    securePortTiles: [6, 16, 26, 38, 46],
    firewallTrapTiles: [12, 22, 32, 40, 48],
    challenges: [
      {
        type: 'quiz',
        question: 'What is a subquery in SQL?',
        options: ['A query that runs after the main query', 'A query nested inside another query', 'A query that updates data', 'A query that deletes data'],
        correctAnswer: 1,
        explanation: 'A subquery is a query nested inside another SQL query, used to return data that will be used in the main query.',
        points: 20
      },
      {
        type: 'scenario',
        question: 'What is SQL injection?',
        options: ['A way to optimize SQL queries', 'A security vulnerability where malicious SQL code is inserted into queries', 'A method to backup databases', 'A type of database index'],
        correctAnswer: 1,
        explanation: 'SQL injection is a code injection technique that exploits security vulnerabilities by inserting malicious SQL statements into an entry field.',
        points: 25
      },
      {
        type: 'quiz',
        question: 'Which is the best way to prevent SQL injection?',
        options: ['Use string concatenation for queries', 'Use prepared statements with parameterized queries', 'Disable error messages', 'Use admin privileges for all queries'],
        correctAnswer: 1,
        explanation: 'Prepared statements with parameterized queries separate SQL code from data, preventing malicious code injection.',
        points: 25
      },
      {
        type: 'quiz',
        question: 'What does the HAVING clause do in SQL?',
        options: ['Filters rows before grouping', 'Filters groups after GROUP BY', 'Sorts the results', 'Joins tables'],
        correctAnswer: 1,
        explanation: 'HAVING is used to filter groups created by GROUP BY, while WHERE filters rows before grouping.',
        points: 20
      },
      {
        type: 'scenario',
        question: 'A user input field accepts: \' OR \'1\'=\'1. What is happening?',
        options: ['Normal query execution', 'SQL injection attack attempt', 'Database optimization', 'Data validation'],
        correctAnswer: 1,
        explanation: 'This is a classic SQL injection attack that tries to manipulate the query logic to bypass authentication or access unauthorized data.',
        points: 30
      }
    ],
    securePortInfos: [
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: Subqueries can be used in SELECT, FROM, and WHERE clauses. They help break down complex problems into manageable parts and can make your queries more readable!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: Indexes dramatically speed up data retrieval! Create indexes on columns frequently used in WHERE, JOIN, and ORDER BY clauses. But remember, too many indexes can slow down INSERT and UPDATE operations!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: Transactions ensure data integrity! Use BEGIN, COMMIT, and ROLLBACK to group multiple operations. If one fails, you can undo all changes to maintain database consistency!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: Views are virtual tables based on queries. They simplify complex queries, enhance security by restricting data access, and provide a consistent interface to your data!',
        icon: '⚡'
      },
      {
        title: 'Secure Port Bonus! 🚀',
        message: 'SQL TIP: Stored procedures improve performance and security! They\'re precompiled, reduce network traffic, and help prevent SQL injection by separating code from data!',
        icon: '⚡'
      }
    ],
    firewallTrapInfos: [
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Never concatenate user input directly into SQL queries! This is the #1 cause of SQL injection vulnerabilities. Always use parameterized queries or prepared statements!',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Correlated subqueries execute once for each row in the outer query, making them very slow! Consider using JOINs or EXISTS instead for better performance!',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Granting excessive database privileges is a security risk! Follow the principle of least privilege - give users only the permissions they absolutely need!',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Not backing up your database regularly is dangerous! Hardware failures, human errors, and security breaches can cause permanent data loss. Always have a backup strategy!',
        icon: '🔥'
      },
      {
        title: 'Firewall Trap! ⚠️',
        message: 'SQL WARNING: Exposing detailed error messages to users reveals database structure to attackers! Log errors securely and show generic messages to users!',
        icon: '🔥'
      }
    ]
  }
];

const InfoModal = ({ info, moveAmount, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`rounded-3xl p-8 max-w-2xl w-full shadow-2xl ${
        moveAmount > 0 
          ? 'bg-gradient-to-br from-green-500 to-blue-600' 
          : 'bg-gradient-to-br from-red-500 to-orange-600'
      }`}>
        <div className="text-center mb-4">
          <span className="text-8xl">{info.icon}</span>
        </div>
        <h2 className="text-4xl font-bold text-white mb-4 text-center">{info.title}</h2>
        <div className="bg-white bg-opacity-20 p-6 rounded-xl mb-6">
          <p className="text-xl text-white leading-relaxed">{info.message}</p>
        </div>
        <div className="text-center mb-6">
          <p className="text-2xl font-bold text-white">
            {moveAmount > 0 
              ? `🎉 Jump ahead ${moveAmount} spaces!` 
              : `⚠️ Fall back ${Math.abs(moveAmount)} spaces!`}
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-3 rounded-full font-bold text-xl hover:scale-105 transform transition">
          Continue ✨
        </button>
      </div>
    </div>
  );
};

const MainMenu = ({ onStartGame, onShowInstructions }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="mb-8 animate-bounce">
          <span className="text-9xl">🔐</span>
        </div>
        <h1 className="text-7xl font-bold text-white mb-4 animate-pulse">
          Cypher Quest
        </h1>
        <p className="text-2xl text-blue-200 mb-12">Master SQL Through Adventure!</p>
        
        <div className="space-y-4">
          <button
            onClick={onStartGame}
            className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white px-12 py-6 rounded-full text-2xl font-bold hover:scale-110 transform transition shadow-2xl">
            🎮 Start Game
          </button>
          
          <button
            onClick={onShowInstructions}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white px-12 py-6 rounded-full text-2xl font-bold hover:scale-110 transform transition shadow-2xl">
            📖 How to Play
          </button>
        </div>

        <div className="mt-12 text-blue-200">
          <p className="text-lg">🎯 Learn SQL fundamentals</p>
          <p className="text-lg">🛡️ Understand database security</p>
          <p className="text-lg">🏆 Compete with friends or AI</p>
        </div>
      </div>
    </div>
  );
};

const InstructionsModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <h2 className="text-4xl font-bold text-white mb-6">📖 How to Play</h2>
        
        <div className="space-y-6 text-white">
          <div className="bg-white bg-opacity-10 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">🎯 Objective</h3>
            <p className="text-lg">Be the first player to reach the end of the board while learning SQL concepts!</p>
          </div>

          <div className="bg-white bg-opacity-10 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">🎲 Gameplay</h3>
            <ul className="list-disc list-inside space-y-2 text-lg">
              <li>Roll the dice to move forward</li>
              <li>Land on special tiles to answer SQL questions</li>
              <li>Answer correctly to continue your turn</li>
              <li>First player to reach the finish wins!</li>
            </ul>
          </div>

          <div className="bg-white bg-opacity-10 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">🎨 Special Tiles</h3>
            <ul className="space-y-2 text-lg">
              <li>⚡ <strong>Secure Ports:</strong> Learn SQL tips and jump ahead 3 spaces!</li>
              <li>🔥 <strong>Firewall Traps:</strong> Learn SQL warnings and fall back 2 spaces!</li>
              <li>🎯 <strong>Challenge Tiles:</strong> Answer SQL questions to prove your knowledge!</li>
            </ul>
          </div>

          <div className="bg-white bg-opacity-10 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">🎮 Game Modes</h3>
            <ul className="list-disc list-inside space-y-2 text-lg">
              <li><strong>Single Player:</strong> Play against AI opponents</li>
              <li><strong>Multiplayer:</strong> Play with up to 4 friends</li>
            </ul>
          </div>

          <div className="bg-white bg-opacity-10 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">📚 Levels</h3>
            <ul className="list-disc list-inside space-y-2 text-lg">
              <li><strong>SQL Basics:</strong> Learn fundamental SQL queries</li>
              <li><strong>SQL Intermediate:</strong> Master JOINs and aggregate functions</li>
              <li><strong>SQL Advanced & Security:</strong> Complex queries and SQL injection prevention</li>
            </ul>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-8 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:scale-105 transform transition">
          Got it! Let's Play 🚀
        </button>
      </div>
    </div>
  );
};

const ModeSelectModal = ({ onSelectMode }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl p-8 max-w-2xl w-full shadow-2xl">
        <h2 className="text-4xl font-bold text-white mb-8 text-center">Choose Game Mode</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => onSelectMode('single')}
            className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-2xl hover:scale-105 transform transition">
            <div className="text-6xl mb-4">🤖</div>
            <h3 className="text-2xl font-bold text-white mb-2">Single Player</h3>
            <p className="text-blue-100">Play against AI opponents</p>
          </button>

          <button
            onClick={() => onSelectMode('multi')}
            className="bg-gradient-to-br from-green-500 to-blue-600 p-8 rounded-2xl hover:scale-105 transform transition">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-2xl font-bold text-white mb-2">Multiplayer</h3>
            <p className="text-green-100">Play with friends (up to 4 players)</p>
          </button>
        </div>
      </div>
    </div>
  );
};

const LevelSelectModal = ({ levels, onSelectLevel }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <h2 className="text-4xl font-bold text-white mb-8 text-center">Choose Your Level</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {levels.map(level => (
            <button
              key={level.id}
              onClick={() => onSelectLevel(level.id)}
              className={`p-6 rounded-2xl hover:scale-105 transform transition ${
                level.difficulty === 'easy' 
                  ? 'bg-gradient-to-br from-green-500 to-blue-600'
                  : level.difficulty === 'medium'
                  ? 'bg-gradient-to-br from-yellow-500 to-orange-600'
                  : 'bg-gradient-to-br from-red-500 to-purple-600'
              }`}>
              <div className="text-6xl mb-4">{level.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-2">{level.name}</h3>
              <p className="text-white text-sm mb-3">{level.description}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                level.difficulty === 'easy'
                  ? 'bg-green-200 text-green-800'
                  : level.difficulty === 'medium'
                  ? 'bg-yellow-200 text-yellow-800'
                  : 'bg-red-200 text-red-800'
              }`}>
                {level.difficulty.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const GameBoard = ({ gameState, currentLevel, onRollDice, onSelectAnswer, onSubmitAnswer, onCloseChallenge, onExitGame, onCloseInfo }) => {
  const getTileClass = (index) => {
    const isSpecial = currentLevel.specialTiles.includes(index);
    const isSecurePort = currentLevel.securePortTiles.includes(index);
    const isFirewallTrap = currentLevel.firewallTrapTiles.includes(index);
    const hasPlayer = gameState.players.some(p => p.position === index);
    
    let classes = 'w-16 h-16 rounded-lg flex items-center justify-center font-bold transition-all relative ';
    
    if (isSecurePort) {
      classes += 'bg-gradient-to-br from-green-400 to-blue-500 animate-pulse shadow-lg ';
    } else if (isFirewallTrap) {
      classes += 'bg-gradient-to-br from-red-400 to-orange-500 animate-pulse shadow-lg ';
    } else if (isSpecial) {
      classes += 'bg-gradient-to-br from-yellow-400 to-orange-500 animate-pulse shadow-lg ';
    } else {
      classes += 'bg-gradient-to-br from-blue-400 to-purple-500 ';
    }
    
    if (hasPlayer) {
      classes += 'ring-4 ring-white scale-110 ';
    }
    
    return classes;
  };

  const getTileIcon = (index) => {
    const isSecurePort = currentLevel.securePortTiles.includes(index);
    const isFirewallTrap = currentLevel.firewallTrapTiles.includes(index);
    
    if (isSecurePort) return '⚡';
    if (isFirewallTrap) return '🔥';
    return '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4">
      <div className="max-w-7xl mx-auto mb-6">
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">{currentLevel.name} {currentLevel.icon}</h1>
            <p className="text-blue-200">{currentLevel.description}</p>
          </div>
          <button
            onClick={onExitGame}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-bold transition">
            Exit Game
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 mb-6">
          <div className="grid grid-cols-10 gap-2 mb-6">
            {Array.from({ length: currentLevel.boardSize }).map((_, index) => (
              <div key={index} className={getTileClass(index)}>
                <span className="text-white text-sm">{index + 1}</span>
                <span className="absolute top-1 right-1 text-lg">{getTileIcon(index)}</span>
                <div className="absolute mt-8 flex gap-1">
                  {gameState.players.map(player => 
                    player.position === index && (
                      <span key={player.id} style={{ color: player.color }} className="text-2xl">
                        {player.character === 'Cipher' ? '🔐' : 
                         player.character === 'Firewall' ? '🛡️' : 
                         player.character === 'Byte' ? '💾' : '🔧'}
                      </span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {gameState.players.map((player, index) => (
              <div
                key={player.id}
                className={`p-4 rounded-xl ${
                  gameState.currentPlayer === index ? 'ring-4 ring-yellow-400 scale-105' : ''
                }`}
                style={{ backgroundColor: player.color + '40' }}>
                <div className="text-3xl mb-2">
                  {player.character === 'Cipher' ? '🔐' : 
                   player.character === 'Firewall' ? '🛡️' : 
                   player.character === 'Byte' ? '💾' : '🔧'}
                </div>
                <div className="text-white font-bold">{player.character}</div>
                <div className="text-white text-sm">Position: {player.position + 1}</div>
                {player.isAI && <div className="text-yellow-300 text-xs">🤖 AI</div>}
              </div>
            ))}
          </div>

          <div className="text-center">
            {gameState.showDice && (
              <div className="text-8xl mb-4 animate-bounce">
                🎲 {gameState.diceRoll}
              </div>
            )}
            {gameState.aiThinking && (
              <div className="text-white text-xl mb-4">
                🤖 AI is thinking...
              </div>
            )}
            {!gameState.winner && !gameState.showChallenge && !gameState.players[gameState.currentPlayer].isAI && (
              <button
                onClick={onRollDice}
                disabled={gameState.showDice}
                className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:scale-110 transform transition shadow-lg disabled:opacity-50">
                🎲 Roll Dice
              </button>
            )}
          </div>
        </div>

        {gameState.showInfo && (
          <InfoModal
            info={gameState.currentInfo}
            moveAmount={gameState.pendingMove}
            onClose={onCloseInfo}
          />
        )}

        {gameState.winner !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
              <div className="text-8xl mb-4 animate-bounce">🏆</div>
              <h2 className="text-4xl font-bold text-white mb-4">Winner!</h2>
              <p className="text-2xl text-white mb-6">
                {gameState.players[gameState.winner].character} wins!
              </p>
              <button
                onClick={onExitGame}
                className="bg-white text-orange-500 px-8 py-3 rounded-full font-bold hover:scale-110 transform transition">
                Back to Menu
              </button>
            </div>
          </div>
        )}

        {gameState.showChallenge && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl p-8 max-w-2xl w-full shadow-2xl">
              <h2 className="text-3xl font-bold text-white mb-4">🎯 Challenge!</h2>
              <p className="text-xl text-white mb-6">{gameState.currentChallenge?.question}</p>
              
              <div className="space-y-3 mb-6">
                {gameState.currentChallenge?.options?.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => onSelectAnswer(index)}
                    className={`w-full p-4 rounded-xl text-left font-semibold transition ${
                      gameState.selectedAnswer === index
                        ? 'bg-blue-500 text-white scale-105'
                        : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
                    }`}>
                    {option}
                  </button>
                ))}
              </div>

              {gameState.showResult && (
                <div className={`p-4 rounded-xl mb-4 ${
                  gameState.isCorrect ? 'bg-green-500' : 'bg-red-500'
                }`}>
                  <p className="text-white font-bold text-xl mb-2">
                    {gameState.isCorrect ? '✅ Correct!' : '❌ Incorrect'}
                  </p>
                  <p className="text-white">{gameState.currentChallenge?.explanation}</p>
                </div>
              )}

              <div className="flex gap-4">
                {!gameState.showResult && (
                  <button
                    onClick={onSubmitAnswer}
                    disabled={gameState.selectedAnswer === null}
                    className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-full font-bold hover:scale-105 transform transition disabled:opacity-50">
                    Submit Answer
                  </button>
                )}
                {gameState.showResult && (
                  <button
                    onClick={onCloseChallenge}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold hover:scale-105 transform transition">
                    Continue
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  const [gameState, setGameState] = useState({
    currentPlayer: 0,
    players: [],
    diceRoll: null,
    showDice: false,
    gameStarted: false,
    winner: null,
    currentChallenge: null,
    showChallenge: false,
    selectedAnswer: null,
    showResult: false,
    isCorrect: false,
    gameMode: null,
    selectedLevel: 1,
    showInstructions: false,
    showModeSelect: false,
    showLevelSelect: false,
    showMainMenu: true,
    aiThinking: false,
    showInfo: false,
    currentInfo: null,
    pendingMove: 0
  });

  const currentLevel = LEVELS.find(l => l.id === gameState.selectedLevel);

  const handleModeSelect = (mode) => {
    setGameState(prev => ({
      ...prev,
      gameMode: mode,
      showModeSelect: false,
      showLevelSelect: true
    }));
  };

  const handleLevelSelect = (levelId) => {
    setGameState(prev => ({
      ...prev,
      selectedLevel: levelId,
      showLevelSelect: false
    }));
    startGame(levelId);
  };

  const startGame = (levelId) => {
    const numPlayers = gameState.gameMode === 'single' ? 2 : 4;
    const players = [];
    
    for (let i = 0; i < numPlayers; i++) {
      players.push({
        id: i,
        position: 0,
        character: CHARACTERS[i].name,
        color: CHARACTERS[i].color,
        isAI: gameState.gameMode === 'single' && i > 0
      });
    }

    setGameState(prev => ({
      ...prev,
      players,
      gameStarted: true,
      showMainMenu: false
    }));
  };

  const rollDice = () => {
    if (gameState.winner || gameState.showChallenge) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setGameState(prev => ({
      ...prev,
      diceRoll: roll,
      showDice: true
    }));

    setTimeout(() => {
      movePlayer(roll);
      setGameState(prev => ({ ...prev, showDice: false }));
    }, 1000);
  };

  const movePlayer = (spaces) => {
    const newPlayers = [...gameState.players];
    const player = newPlayers[gameState.currentPlayer];
    player.position += spaces;

    if (player.position >= currentLevel.boardSize - 1) {
      player.position = currentLevel.boardSize - 1;
      setGameState(prev => ({
        ...prev,
        players: newPlayers,
        winner: gameState.currentPlayer
      }));
      return;
    }

    const securePortIndex = currentLevel.securePortTiles.indexOf(player.position);
    if (securePortIndex !== -1) {
      const jumpAmount = 3;
      setGameState(prev => ({
        ...prev,
        players: newPlayers,
        pendingMove: jumpAmount,
        currentInfo: currentLevel.securePortInfos[securePortIndex % currentLevel.securePortInfos.length],
        showInfo: true
      }));
      return;
    }

    const firewallTrapIndex = currentLevel.firewallTrapTiles.indexOf(player.position);
    if (firewallTrapIndex !== -1) {
      const fallAmount = -2;
      setGameState(prev => ({
        ...prev,
        players: newPlayers,
        pendingMove: fallAmount,
        currentInfo: currentLevel.firewallTrapInfos[firewallTrapIndex % currentLevel.firewallTrapInfos.length],
        showInfo: true
      }));
      return;
    }

    setGameState(prev => ({ ...prev, players: newPlayers }));

    if (currentLevel.specialTiles.includes(player.position)) {
      showChallenge();
    } else {
      nextPlayer();
    }
  };

  const closeInfo = () => {
    const newPlayers = [...gameState.players];
    const player = newPlayers[gameState.currentPlayer];
    player.position += gameState.pendingMove;

    if (player.position < 0) {
      player.position = 0;
    }

    if (player.position >= currentLevel.boardSize - 1) {
      player.position = currentLevel.boardSize - 1;
      setGameState(prev => ({
        ...prev,
        players: newPlayers,
        winner: gameState.currentPlayer,
        showInfo: false,
        currentInfo: null,
        pendingMove: 0
      }));
      return;
    }

    setGameState(prev => ({
      ...prev,
      players: newPlayers,
      showInfo: false,
      currentInfo: null,
      pendingMove: 0
    }));

    if (currentLevel.specialTiles.includes(player.position)) {
      showChallenge();
    } else {
      nextPlayer();
    }
  };

  const showChallenge = () => {
    const challenges = currentLevel.challenges;
    const challenge = challenges[Math.floor(Math.random() * challenges.length)];
    setGameState(prev => ({
      ...prev,
      currentChallenge: challenge,
      showChallenge: true
    }));
  };

  const selectAnswer = (index) => {
    setGameState(prev => ({ ...prev, selectedAnswer: index }));
  };

  const submitAnswer = () => {
    if (gameState.selectedAnswer === null) return;

    const isCorrect = gameState.selectedAnswer === gameState.currentChallenge.correctAnswer;
    setGameState(prev => ({
      ...prev,
      isCorrect,
      showResult: true
    }));
  };

  const closeChallenge = () => {
    setGameState(prev => ({
      ...prev,
      showChallenge: false,
      showResult: false,
      selectedAnswer: null,
      currentChallenge: null
    }));
    nextPlayer();
  };

  const nextPlayer = () => {
    const nextPlayerIndex = (gameState.currentPlayer + 1) % gameState.players.length;
    setGameState(prev => ({
      ...prev,
      currentPlayer: nextPlayerIndex
    }));
    
    if (gameState.players[nextPlayerIndex].isAI) {
      handleAITurn();
    }
  };

  const handleAITurn = () => {
    setGameState(prev => ({ ...prev, aiThinking: true }));
    setTimeout(() => {
      rollDice();
      setGameState(prev => ({ ...prev, aiThinking: false }));
    }, 1500);
  };

  const exitToMainMenu = () => {
    setGameState({
      currentPlayer: 0,
      players: [],
      diceRoll: null,
      showDice: false,
      gameStarted: false,
      winner: null,
      currentChallenge: null,
      showChallenge: false,
      selectedAnswer: null,
      showResult: false,
      isCorrect: false,
      gameMode: null,
      selectedLevel: 1,
      showInstructions: false,
      showModeSelect: false,
      showLevelSelect: false,
      showMainMenu: true,
      aiThinking: false,
      showInfo: false,
      currentInfo: null,
      pendingMove: 0
    });
  };

  return (
    <div className="App">
      {gameState.showMainMenu && (
        <MainMenu
          onStartGame={() => setGameState(prev => ({ ...prev, showMainMenu: false, showModeSelect: true }))}
          onShowInstructions={() => setGameState(prev => ({ ...prev, showInstructions: true }))}
        />
      )}

      {gameState.showInstructions && (
        <InstructionsModal
          onClose={() => setGameState(prev => ({ ...prev, showInstructions: false }))}
        />
      )}

      {gameState.showModeSelect && (
        <ModeSelectModal onSelectMode={handleModeSelect} />
      )}

      {gameState.showLevelSelect && (
        <LevelSelectModal levels={LEVELS} onSelectLevel={handleLevelSelect} />
      )}

      {gameState.gameStarted && (
        <GameBoard
          gameState={gameState}
          currentLevel={currentLevel}
          onRollDice={rollDice}
          onSelectAnswer={selectAnswer}
          onSubmitAnswer={submitAnswer}
          onCloseChallenge={closeChallenge}
          onExitGame={exitToMainMenu}
          onCloseInfo={closeInfo}
        />
      )}
    </div>
  );
}

export default App;