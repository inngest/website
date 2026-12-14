package fan_in

import "context"

func createWorkspace(ctx context.Context, userID string) (any, error) {
	return "workspace", nil
}

func lookupCompany(ctx context.Context, email string) (any, error) {
	return "company", nil
}

func sendOnboardingEmail(ctx context.Context, email string, workspace any, company any) error {
	return nil
}
