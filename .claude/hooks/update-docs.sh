#!/bin/bash

# Documentation Update Hook for use-llm-react-hooks
# This script runs after code changes to keep documentation in sync

PROJECT_DIR="$CLAUDE_PROJECT_DIR"
CHANGED_FILE="$1"

# Only trigger on significant code changes (not documentation files)
if [[ "$CHANGED_FILE" =~ \.(md|txt)$ ]]; then
    echo "Documentation file changed, skipping auto-update"
    exit 0
fi

# Only trigger on source code changes
if [[ ! "$CHANGED_FILE" =~ src/|package\.json|example/ ]]; then
    echo "Non-source file changed, skipping documentation update"
    exit 0
fi

echo "🔄 Code change detected in: $CHANGED_FILE"
echo "📝 Consider updating documentation files:"
echo "   - README.md (API changes, new features)"
echo "   - CLAUDE.md (architecture, guidelines)"
echo "   - CONTRIBUTING.md (development workflow)"
echo ""
echo "💡 Tip: Ask Claude Code to review and update docs automatically!"

# Optional: You could add actual documentation generation here
# For now, we'll just remind the user to update docs