import { toast } from 'react-toastify';

// Service to handle success feedback and notifications
const SuccessFeedbackService = {
  // Show a success message
  showSuccess: (message: string, options?: any) => {
    toast.success(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      ...options
    });
  },

  // Show a success message for API operations
  showOperationSuccess: (operation: string) => {
    const messages: Record<string, string> = {
      'create': 'Item created successfully!',
      'update': 'Item updated successfully!',
      'delete': 'Item deleted successfully!',
      'login': 'Login successful!',
      'logout': 'Logged out successfully!',
      'register': 'Account created successfully!'
    };

    const message = messages[operation] || `${operation} operation completed successfully!`;
    toast.success(message);
  },

  // Show a custom success message with action
  showCustomSuccess: (message: string, actionText?: string, actionHandler?: () => void) => {
    if (actionText && actionHandler) {
      toast.success(
        <div>
          {message}
          <button 
            onClick={actionHandler}
            className="btn btn-light btn-sm ms-2"
          >
            {actionText}
          </button>
        </div>
      );
    } else {
      toast.success(message);
    }
  }
};

export default SuccessFeedbackService;