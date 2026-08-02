import { Route, Routes } from "react-router-dom"
import { AppLayout } from "@/app/layouts/AppLayout"
import { ProtectedRoute } from "@/shared/components/ProtectedRoute"
import { GuestOnlyRoute } from "@/shared/components/GuestOnlyRoute"
import { LoginPage } from "@/features/auth/pages/LoginPage"
import { RegisterPage } from "@/features/auth/pages/RegisterPage"
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage"
import { ListingsPage } from "@/features/listings/pages/ListingsPage"
import { ListingDetailPage } from "@/features/listings/pages/ListingDetailPage"
import { CreateListingPage } from "@/features/listings/pages/CreateListingPage"
import { EditListingPage } from "@/features/listings/pages/EditListingPage"
import { MyListingsPage } from "@/features/listings/pages/MyListingsPage"
import { MyReferralsPage } from "@/features/referrals/pages/MyReferralsPage"
import { IncomingReferralsPage } from "@/features/referrals/pages/IncomingReferralsPage"
import { EarningsPage } from "@/features/earnings/pages/EarningsPage"
import { AccountPage } from "@/features/account/pages/AccountPage"
import { LandingPage } from "@/features/marketing/pages/LandingPage"
import { NotFoundPage } from "@/shared/components/NotFoundPage"

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestOnlyRoute />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/listings/new" element={<CreateListingPage />} />
          <Route path="/listings/:id" element={<ListingDetailPage />} />
          <Route path="/listings/:id/edit" element={<EditListingPage />} />
          <Route path="/my-listings" element={<MyListingsPage />} />
          <Route path="/referrals/mine" element={<MyReferralsPage />} />
          <Route
            path="/referrals/incoming"
            element={<IncomingReferralsPage />}
          />
          <Route path="/earnings" element={<EarningsPage />} />
          <Route path="/account" element={<AccountPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
