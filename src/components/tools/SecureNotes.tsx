import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff, Save, Trash2 } from 'lucide-react';

const SecureNotes = () => {
  const [notes, setNotes] = useState<Array<{
    id: string;
    title: string;
    content: string;
    createdAt: string;
  }>>([]);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [showContent, setShowContent] = useState<Record<string, boolean>>({});

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem('secureNotes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem('secureNotes', JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (newNote.title && newNote.content) {
      setNotes([
        {
          id: Date.now().toString(),
          ...newNote,
          createdAt: new Date().toISOString()
        },
        ...notes
      ]);
      setNewNote({ title: '', content: '' });
    }
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const toggleContent = (id: string) => {
    setShowContent(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-4">
      <div className="bg-gray-800 p-4 rounded-lg space-y-3">
        <input
          type="text"
          value={newNote.title}
          onChange={(e) => setNewNote(prev => ({ ...prev, title: e.target.value }))}
          placeholder="Note title"
          className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg"
        />
        <textarea
          value={newNote.content}
          onChange={(e) => setNewNote(prev => ({ ...prev, content: e.target.value }))}
          placeholder="Secure note content..."
          className="w-full h-32 px-4 py-2 bg-gray-700 text-white rounded-lg resize-none"
        />
        <button
          onClick={addNote}
          disabled={!newNote.title || !newNote.content}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Save className="h-4 w-4" />
          Save Note
        </button>
      </div>

      <div className="space-y-3">
        {notes.map(note => (
          <div key={note.i} className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-white flex items-center gap-2">
                <Lock className="h-4 w-4 text-blue-500" />
                {note.title}
              </h4>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleContent(note.id)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {showContent[note.id] ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            {showContent[note.id] && (
              <p className="text-gray-300 text-sm whitespace-pre-wrap">
                {note.content}
              </p>
            )}
            <div className="mt-2 text-xs text-gray-500">
              Created: {new Date(note.createdAt).toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {notes.length === 0 && (
        <div className="text-center text-gray-400">
          No secure notes yet. Create one above!
        </div>
      )}
    </div>
  );
};

export default SecureNotes;