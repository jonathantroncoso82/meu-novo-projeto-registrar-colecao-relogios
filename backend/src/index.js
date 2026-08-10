const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');
const auditLogMiddleware = require('./middleware/auditLog');
const usersRouter = require('./routes/users');
const watchesRouter = require('./routes/watches');
const historyRouter = require('./routes/history');
const financialRouter = require('./routes/financial');
const exportRouter = require('./routes/export');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.use(auditLogMiddleware);

app.use('/api', usersRouter);
app.use('/api', watchesRouter);
app.use('/api', historyRouter);
app.use('/api', financialRouter);
app.use('/api', exportRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
