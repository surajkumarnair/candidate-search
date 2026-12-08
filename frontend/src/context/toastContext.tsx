import { Alert, Snackbar } from '@mui/material';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type ToastSeverity = 'success' | 'error' | 'info' | 'warning';

type ToastContextValue = {
	showToaster: (message: string, severity?: ToastSeverity) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

type ToastState = {
	open: boolean;
	message: string;
	severity: ToastSeverity;
};

const INITIAL_TOAST: ToastState = {
	open: false,
	message: '',
	severity: 'info',
};

export function ToastProvider({ children }: { children: ReactNode }) {
	const [toast, setToast] = useState<ToastState>(INITIAL_TOAST);

	const showToaster = useCallback((message: string, severity: ToastSeverity = 'info') => {
		setToast({
			open: true,
			message,
			severity,
		});
	}, []);

	const handleClose = (_event?: unknown, reason?: string) => {
		if (reason === 'clickaway') {
			return;
		}

		setToast((current) => ({ ...current, open: false }));
	};

	const value = useMemo<ToastContextValue>(() => ({ showToaster }), [showToaster]);

	return (
		<ToastContext.Provider value={value}>
			{children}
			<Snackbar
				open={toast.open}
				autoHideDuration={4000}
				onClose={handleClose}
				anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
			>
				<Alert
					onClose={handleClose}
					severity={toast.severity}
					variant="filled"
					elevation={6}
					sx={{
						width: '100%',
						...(toast.severity === 'error'
							? {
									backgroundColor: '#d32f2f',
									color: '#fff',
									'& .MuiAlert-icon': { color: '#fff' },
								}
							: null),
					}}
				>
					{toast.message}
				</Alert>
			</Snackbar>
		</ToastContext.Provider>
	);
}

export function useToast(): ToastContextValue {
	const context = useContext(ToastContext);

	if (!context) {
		throw new Error('useToast must be used inside ToastProvider.');
	}

	return context;
}
