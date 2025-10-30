import React, { useState, useRef, useEffect } from 'react';
import { 
  Container, 
  CssBaseline, 
  AppBar, 
  Toolbar, 
  Typography, 
  Box, 
  TextField, 
  IconButton, 
  Paper, 
  List, 
  ListItem, 
  ListItemText, 
  CircularProgress,
  Tooltip
} from '@mui/material';
import { Send as SendIcon, Info as InfoIcon } from '@mui/icons-material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import axios from 'axios';

// Create a theme instance
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
  },
});

function App() {
  const [messages, setMessages] = useState([
    { 
      text: "Welcome to SafeNet! How can I assist you with our UAV child transport service today?", 
      sender: 'bot',
      timestamp: new Date(),
      source: 'system'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom of chat when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { 
      text: input, 
      sender: 'user', 
      timestamp: new Date() 
    };
    
    // Add user message to chat
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Send message to backend
      const response = await axios.post('http://localhost:3000/api/chat', { 
        message: input 
      });

      // Add bot response to chat
      const botMessage = { 
        text: response.data.response, 
        sender: 'bot', 
        timestamp: new Date(),
        source: response.data.source || 'perplexity',
        section: response.data.section
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        text: 'Sorry, I encountered an error. Please try again later.',
        sender: 'bot',
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              SafeNet UAV Transport
            </Typography>
            <Tooltip title="SafeNet helps you with UAV child transport services">
              <IconButton color="inherit">
                <InfoIcon />
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>

        <Container 
          maxWidth="md" 
          sx={{ 
            flexGrow: 1, 
            display: 'flex', 
            flexDirection: 'column',
            py: 2,
            overflow: 'hidden'
          }}
        >
          <Paper 
            elevation={3} 
            sx={{ 
              flexGrow: 1, 
              display: 'flex', 
              flexDirection: 'column',
              overflow: 'hidden',
              mb: 2,
              backgroundColor: 'background.paper',
            }}
          >
            <Box 
              sx={{ 
                p: 2, 
                overflowY: 'auto', 
                flexGrow: 1,
                '& > * + *': { mt: 2 }
              }}
            >
              <List>
                {messages.map((msg, index) => (
                  <ListItem 
                    key={index} 
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                      p: 1,
                    }}
                  >
                    <Box
                      sx={{
                        maxWidth: '80%',
                        p: 2,
                        borderRadius: 2,
                        bgcolor: msg.sender === 'user' ? 'primary.main' : 'grey.200',
                        color: msg.sender === 'user' ? 'white' : 'text.primary',
                        position: 'relative',
                        wordBreak: 'break-word',
                      }}
                    >
                      <Typography variant="body1">{msg.text}</Typography>
                      <Box 
                        sx={{ 
                          display: 'flex', 
                          justifyContent: 'flex-end',
                          mt: 1,
                          opacity: 0.7,
                          fontSize: '0.75rem',
                          color: msg.sender === 'user' ? 'rgba(255, 255, 255, 0.8)' : 'text.secondary'
                        }}
                      >
                        {formatTime(msg.timestamp)}
                        {msg.source && (
                          <Box component="span" sx={{ ml: 1, fontStyle: 'italic' }}>
                            (Source: {msg.source}{msg.section ? ` - ${msg.section}` : ''})
                          </Box>
                        )}
                      </Box>
                    </Box>
                  </ListItem>
                ))}
                {isLoading && (
                  <ListItem sx={{ justifyContent: 'center' }}>
                    <CircularProgress size={24} />
                  </ListItem>
                )}
                <div ref={messagesEndRef} />
              </List>
            </Box>
          </Paper>

          <Box 
            component="form" 
            onSubmit={handleSend}
            sx={{ 
              display: 'flex', 
              gap: 1,
              pt: 1,
              pb: 2
            }}
          >
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Ask about our UAV transport services..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend(e)}
              disabled={isLoading}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 4,
                  backgroundColor: 'background.paper',
                }
              }}
            />
            <IconButton 
              color="primary" 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              sx={{ 
                width: 56, 
                height: 56,
                backgroundColor: 'primary.main',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
                '&:disabled': {
                  backgroundColor: 'grey.400',
                }
              }}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
